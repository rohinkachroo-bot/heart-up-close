# Heart Up Close

A UK family education prototype for selected congenital heart conditions. Commissioned by Rohin, a final-year medical student at Imperial College London, for demonstration during an upcoming Southampton paediatric cardiology elective. These biographical details do not imply institutional endorsement. Independent clinical review is pending for all medical content and diagrams.

## Run locally

Requires Node.js 22.13+ (Node 24 recommended) and pnpm. Use the committed lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by the development server. Managed ChatGPT previews use the current Sites workflow and require its browser capability; when that is unavailable, browser QA is recorded as pending. The hosted private preview is separate from a local development server.

```sh
pnpm exec tsc --noEmit
node --test tests/content.test.mjs
pnpm build
```

The bundled build targets Cloudflare Workers. Hosting configuration in `.openai/hosting.json` identifies the private Site. Keep it private until medical, accessibility and privacy review is complete. No paid services or API keys are needed for educational features.

## Content editing

- `content/schema.ts`: typed article, section, source, support and glossary contracts.
- `content/conditions.ts`: 14 condition articles and their source register.
- `content/guides.ts`: pregnancy/postnatal routes, heart basics, tests/hospital, family life, glossary and support register.
- `content/rules.ts`: deterministic pathways and search. Educational selection only; no diagnosis inference or treatment recommendation.
- `components/heart/BloodJourney.tsx` and `content/blood-story.ts`: the usual-heart and TGA anatomical learning journeys.
- `components/heart/ConditionJourneyView.tsx` and `content/condition-journeys*.ts`: condition-specific anatomical stories, image provenance, focus coordinates and selected illustrative routes. Each condition has a usual-heart comparison. Original flow-map components remain historical code and are not the active condition illustrations.
- `components/heart/Children.tsx`: learning activities for ages 6–10.
- `components/heart/FamilyTools.tsx`: controlled consultation preparation and family-owned worksheet.
- `components/heart/Site.tsx`: navigation, page templates, source presentation and optional device storage.
- `content/condition-stories.ts`: 14 child explanations and historical flow-map story data. The active anatomical stories use the condition-journey files above; independent clinical review remains pending.
- `content/learning-state.ts`: validation and backwards-compatible state for section questions, optional reading progress and reviewer comments.
- `components/heart/ReviewerWorkspace.tsx`: locally exported section feedback; never grants clinical approval.
- `components/heart/consultation-pdf.ts`: client-side consultation PDF with the first three questions prioritised. Image-based PDF pages include a UTF-8 notes attachment; text and JSON downloads remain available.

Each section references source IDs. Change the actual source-check date only after checking the linked evidence. Keep `review` pending until a qualified independent reviewer has actually reviewed that version; do not treat automated checks as clinical review. Preserve a history of clinical amendments and use the review pack.

## Architecture and privacy

React + TypeScript on the supplied Vinext starter. Structured content is bundled with the site. Internal query routes contain only page/condition IDs. Search terms, notes and worksheet content are not added to URLs. No analytics, chatbot, report uploads, accounts or medical inference have been added. Family notes stay in React memory unless the visitor explicitly chooses current-device saving. Storage is limited to this origin and browser; clearing browser data or using another device may remove or hide it. Downloads are ordinary local files outside the app's reset control. Hosting may process ordinary request and access logs.

## Review and maintenance

See `docs/CLINICIAN-REVIEW.md`, `docs/CONTENT-INVENTORY.md`, `docs/TEST-RESULTS.md`, and topic-specific review notes. Run content validation after edits, check mobile/desktop and print, and confirm source URLs and support eligibility periodically. The prototype does not replace advice from a child's clinical team.

The October learning upgrade is documented in `docs/UPGRADE-VERIFICATION.md`. Run all current unit tests with `node --test tests/*.test.mjs`. Review-pack generation is `python scripts/package-deliverables.py`. The script `scripts/generate-review-records.mjs` refreshes the inventory and source register; bundle it for Node using the installed esbuild before executing from the project root.

### Search indexing

Pages default to `noindex, nofollow`. For an approved public launch, set
`NEXT_PUBLIC_ALLOW_INDEXING=true` in the public build environment and redeploy.
Leave it unset for previews and staging. The Journal, saved guides, search and
review workspace stay out of the sitemap and retain their `noindex` directive.
The public sitemap is at `/sitemap.xml`. Old `/?view=...` links redirect to their
clean destinations.
