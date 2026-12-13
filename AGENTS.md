# AGENTS.md

- Home sections use `src/components/SectionHeader.tsx` and the `.eyebrow`, `.btn-primary`, `.btn-outline`, `.bg-glow` classes plus the `tint` color token from `src/index.css`. Why: one shared look across sections; never hard-code colors in components.
- PortfolioSection is shared by the home page and /realisations; sector filters use URL search parameters. Why: consistent demos and shareable filter state.
- Portfolio concepts must remain labelled as demonstrations; never imply real client results or functional payments from illustrative previews. Why: distinguish samples from actual delivered work.
- Images the site displays are local files imported from `src/assets` (or served from `public/`), never `.asset.json` pointers or `/__l5e/` URLs. Why: the site is also deployed on Vercel, where Lovable asset URLs return 404.
- Keep `vercel.json` with its catch-all rewrite to `/index.html`. Why: deep links such as /realisations 404 on Vercel without it.
- The canonical site address is `SITE_URL` in `src/components/Seo.tsx`; `scripts/generate-sitemap.ts`, `index.html`, `public/robots.txt` and `public/llms.txt` must use the same host. Why: the site is served from two hosts and search engines need one reference address.
- Public pages pass `breadcrumb` to `<Seo>`; never add Offer/Product structured data for the illustrative property listings. Why: structured data must not claim listings that are not real.
- Role helpers execute as the caller and rely on user_roles RLS. Why: prevent cross-account role enumeration without breaking own-role checks.
- Public appointment inserts must be pending; consultation proof paths are unique and duplicate submissions return the same public success. Why: callers cannot self-approve appointments or probe private payment state.
- Payment-proof emails link to /admin; the dashboard downloads files with the current session, never persistent signed URLs. Why: revoked administrators cannot fetch new copies of proofs.
