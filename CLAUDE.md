# CLAUDE.md: noalumni.com

Instructions for Claude sessions working on this repository. Owner: Matt LaFleur (No Alumni co-founder). Last updated November 30, 2026.

## Hard rules (never break without Matt's explicit, current instruction)

1. **Do not change /jma, /JMA, /ppa, /PPA, or /commodore.** These forward to live attendee and proposal pages on results.noalumni.com (redirects in `site.config.mjs`). No functionality there changes "automatically" or as a side effect of other work.
2. **Randi Borosh is no longer affiliated with No Alumni.** Her name must never appear anywhere on the site. She may appear only in fan or community photos, never named or tied to any role, and never in team, action, or speaking photos. `scripts/check.mjs` blocks the name.
3. **No em dashes or en dashes** anywhere in copy, headings, alt text, or files. The check blocks them.
4. **No CPA-firm disclaimer language** ("registered CPA firm," "attest services") on this site. The check blocks it.
5. **Survey quotes are anonymous.** Never publish participant names or emails. Organizations are named only when Matt supplied their logos.
6. **Client logos and photos only with permission** (confirmed so far: the 13 logos in `src/reviews.mjs`, including Rush, Pillar To Post, and Front Line Inspection Services).
7. **Do not invent facts, stats, credentials, testimonials, or clients.** Verify, or ask Matt.
8. **Keep client engagements separate.** Do not bring confidential client information (for example, from ThirdRockMD, JMA, or PPA engagements) into this site.
9. **Do not send, post, or share anything outside the repo** (emails, forms, social) without Matt's approval of the final content and recipients.
10. **Every page must work and look polished on phones, tablets, and desktop browsers.** Before publishing any change, check affected pages at 390px (phone), 820px (tablet), and 1440px (desktop): no sideways scrolling, nothing clipped or overlapping, tap targets usable. Run `node scripts/responsive-audit.mjs` (needs the preview server running) to check every page at once.

## Team facts
- Co-founders of No Alumni: Greg Snyder (CEO and Facilitation Master), Matt LaFleur (Chief Integrator and Absolute Financial Clarity), Dave Hall (Director of Design & Artistry).
- Also on the team: Josh Muller (Chief Visionary and Business Coach), Nolan Snyder (Director of Operations & Partnerships).
- Maple Creek Advisors is co-founded by Josh and Matt. The two companies are described as "two separate rooms, led by the same crew" (see `/maple-creek/`).
- Based in Northeast Ohio, working with clients across the country and around the world.

## How the site works
- Static site, plain Node, no dependencies. Content lives in `src/pages.mjs`, `src/growth.mjs`, `src/reviews.mjs`, `src/layout.mjs`; settings in `site.config.mjs`; styles in `src/assets/site.css`.
- `npm run check` builds `dist/` and runs `scripts/check.mjs` (single h1, schema and FAQ match, banned words and names, dashes, OG images). It must pass before any publish.
- Preview locally: `node scripts/serve.mjs` (http://localhost:4321). Check desktop and phone widths with screenshots before publishing.
- Publishing: push to branch `claude/noalumni-site`; GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages at www.noalumni.com, then pings IndexNow. Use `git -c push.negotiate=true push origin claude/noalumni-site`.
- CSS and JS load with content-hash query strings (`ver()` in `src/layout.mjs`) so browsers never pair new HTML with stale assets. When replacing an image, give it a new filename.
- SEO and AEO: JSON-LD on every page, FAQ schema that matches visible FAQs, `llms.txt` and `llms-full.txt`, sitemap, and per-page Open Graph images. Keep them accurate when content changes.

## Style
- Plain, warm, direct English. Lead with the point. Short paragraphs.
- No emojis, no hype, no em or en dashes.
- Respond to Matt as succinctly as possible: answer first, only the specifics he needs, no filler. End with "Confidence: X%."
