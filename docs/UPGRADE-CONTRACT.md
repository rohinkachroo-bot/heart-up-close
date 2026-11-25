# Learning and language upgrade — 9 October 2026

User approved all six proposed features and a whole-site plain-language pass. Keep owner-only hosting and the existing clinical-review status.

## Ownership and interfaces

- `plain_language` (explicit gpt-6.1-sol, medium): conditions, guides, glossary, language review record. Keep IDs, source references, original source-check dates and article schema.
- `visual_stories` (same model/settings): condition-stories data, ConditionStory component and stories CSS. Default `ConditionStory({articleId})` supports VSD, coarctation, TOF and TGA. Named `ChildConditionStory({articleId})` covers all 14 selected conditions. Unsupported IDs return no story. Original, simplified flow maps with source records and clinical-review warnings.
- `learning_tools` (same model/settings): Site integration, family notebook, actual PDF export, local reading state and reviewer workspace. Own new tests for the features. All new notes/progress follow memory-default, explicit device-saving and deletion rules.
- Parent: integration, independent verification assignment after an implementation slot becomes free, review bundle, source workflow and private deployment.

No nested agents; maximum three active. No new backend, account requirement, analytics or personal data in URLs. No automatic clinical approval. All review comments belong to the person entering them and are exported locally.

## Completion checks

Run content/pathway and feature tests, TypeScript, production build, PDF rendering/text-retention checks, and a separate review of the new diagrams, language and state lifecycle. Existing browser evidence describes the previous version only. The required managed-preview control-browser skill is unavailable in this session; do not claim this upgrade has passed browser QA.
