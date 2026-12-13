"""Regression checks using the sandbox's Python Playwright installation."""
import asyncio
import re
from pathlib import Path
from playwright.async_api import async_playwright, expect

env = dict(re.findall(r'^(VITE_[A-Z_]+)="([^"]+)"', (Path(__file__).resolve().parents[1] / '.env').read_text(), re.M))


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1280, 'height': 1800})
        page = await context.new_page()
        page.on('pageerror', lambda error: print('PAGEERROR:', error))
        headers = {'apikey': env['VITE_SUPABASE_PUBLISHABLE_KEY'], 'Content-Type': 'application/json'}
        try:
            await page.goto('http://localhost:8080/admin', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading', name='Espace administration', exact=True)).to_be_visible()
            response = await context.request.post(env['VITE_SUPABASE_URL'] + '/rest/v1/appointments', headers=headers, data={
                'name': 'Security rejection test', 'email': 'security-test@example.com', 'service': 'Test',
                'appointment_date': '2026-12-20', 'appointment_time': '10:00', 'status': 'confirmed',
            })
            assert response.status in (401, 403) and (await response.json()).get('code') == '42501'
            print('PASS: anonymous appointment self-confirmation rejected')
            response = await context.request.post(env['VITE_SUPABASE_URL'] + '/rest/v1/rpc/has_role', headers=headers, data={
                '_user_id': '11111111-2222-4333-8444-555555555555', '_role': 'admin',
            })
            assert response.status in (401, 403), 'Anonymous role lookup was not rejected'
            print('PASS: anonymous role lookup rejected')
        except Exception:
            print(await page.locator('body').aria_snapshot())
            raise
        finally:
            await browser.close()


asyncio.run(main())