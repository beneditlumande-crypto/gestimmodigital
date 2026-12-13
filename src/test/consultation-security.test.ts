import { readFileSync } from "node:fs";
import { transpileModule, ModuleKind } from "typescript";
import { describe, expect, it, vi } from "vitest";

// Execute the real Deno handler with isolated storage, database and mail adapters.
const source = readFileSync("supabase/functions/send-consultation-notification/index.ts", "utf8")
  .replace(/^import[\s\S]*?;\n/gm, "");
const js = transpileModule(source, { compilerOptions: { module: ModuleKind.None } }).outputText;
const proofPath = "11111111-2222-4333-8444-555555555555.png";
const payload = { name: "Test", email: "test@example.com", date: "2026-12-20", time: "10:00", payerNumber: "0123456789", proofPath };

function setup(error: { code: string } | null = null, fresh = true) {
  let handler: (req: Request) => Promise<Response>;
  const insert = vi.fn().mockResolvedValue({ error });
  const list = vi.fn().mockResolvedValue({ data: [{ name: proofPath, created_at: new Date(Date.now() - (fresh ? 0 : 3600000)).toISOString() }] });
  const sendEmail = vi.fn().mockResolvedValue(true);
  const from = vi.fn().mockReturnValue({ insert }); // No private read adapter exists.
  const storageFrom = vi.fn().mockReturnValue({ list }); // No signed URL adapter exists.
  new Function("Deno", "createClient", "corsHeaders", "esc", "kinshasaNow", "NOTIFY_TO", "sendEmail", "autoReplyHtml", js)(
    { serve: (fn: typeof handler) => { handler = fn; }, env: { get: () => "test" } },
    () => ({ from, storage: { from: storageFrom } }), {}, (s: string) => s,
    () => "today", "owner@example.com", sendEmail, () => "receipt",
  );
  return { call: () => handler(new Request("https://example.com", { method: "POST", body: JSON.stringify(payload) })), insert, sendEmail };
}

describe("Public consultation security", () => {
  it("returns identical success for new and previously submitted proofs", async () => {
    const fresh = setup();
    const duplicate = setup({ code: "23505" });
    const a = await fresh.call();
    const b = await duplicate.call();
    expect([a.status, await a.json()]).toEqual([200, { ok: true }]);
    expect([b.status, await b.json()]).toEqual([200, { ok: true }]);
    expect(duplicate.sendEmail).not.toHaveBeenCalled();
  });

  it("emails an authenticated administration link rather than a signed proof", async () => {
    const test = setup();
    await test.call();
    expect(test.sendEmail).toHaveBeenCalledTimes(2);
    expect(test.sendEmail.mock.calls[0][0].html).toContain('href="https://www.gestimmodigital.com/admin"');
    expect(test.sendEmail.mock.calls[0][0].html).not.toContain(proofPath);
  });

  it("derives the pending payment status and amount on the server", async () => {
    const test = setup();
    await test.call();
    expect(test.insert).toHaveBeenCalledWith(expect.objectContaining({ payment_status: "en_attente", amount_usd: 50 }));
  });

  it("rejects stale proofs without checking private consultation records", async () => {
    const test = setup(null, false);
    expect((await test.call()).status).toBe(400);
    expect(test.insert).not.toHaveBeenCalled();
  });
});