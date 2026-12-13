# AGENTS.md

- Home sections use `src/components/SectionHeader.tsx` and the `.eyebrow`, `.btn-primary`, `.btn-outline`, `.bg-glow` classes plus the `tint` color token from `src/index.css`. Why: one shared look across sections; never hard-code colors in components.
- PortfolioSection is shared by the home page and /realisations; sector filters use URL search parameters. Why: consistent demos and shareable filter state.
- Portfolio concepts must remain labelled as demonstrations; never imply real client results or functional payments from illustrative previews. Why: distinguish samples from actual delivered work.
- Images the site displays are local files imported from `src/assets` (or served from `public/`), never `.asset.json` pointers or `/__l5e/` URLs. Why: the site is also deployed on Vercel, where Lovable asset URLs return 404.
- Keep `vercel.json` with its catch-all rewrite to `/index.html`. Why: deep links such as /realisations 404 on Vercel without it.
