# Anatomical condition journeys — 11 October 2026

## Review scope

The approved usual-heart/TGA approach is extended to the other 13 selected condition articles. Each story pairs a licensed anatomical illustration with short, manually advanced explanations and a focus highlight. Selected visible routes may show an optional moving marker. This is educational illustration, not a blood-flow simulation or a depiction of an individual child's heart.

Source and artwork records are in CONDITION-ART-A.md and CONDITION-ART-B.md. Per-story sources, source-check dates, licensing and limitations are displayed on the site. Source checks and software checks are not clinical review. **Independent clinical review remains pending.**

## Focused questions for a future clinical reviewer

For each condition in `content/condition-journeys-a.ts` and `content/condition-journeys-b.ts`, please check:

1. Does the artwork show the stated condition and subtype? Are important omissions or associated differences explained?
2. Do each spotlight and marker identify the correct structure in this specific view? Do any movement paths cross tissue, valves or vessels incorrectly?
3. Are any shunt direction or mixing explanations overgeneralised? Are usual postnatal patterns clearly distinguished from newborn, severe or repaired circulation?
4. Does the short explanation correctly describe the main difference without implying that every child has the same severity, management or outcome?
5. For single-ventricle circulation, is the pictured example clearly distinguished from the broader group and from circulation after staged treatment?
6. For TAPVC, is the illustrated drainage pattern clearly labelled as one type, and is the need for blood to reach the left side explained?
7. Are the limitations of colour, scale, marker speed, cutaway views and the normal-heart comparison sufficiently clear for families?

Record feedback against the condition ID and step number. Suggested fields: **condition / step / issue / proposed replacement / supporting source / reviewer and date**. Do not mark the whole site reviewed when only particular stories have been assessed.

## Verification

Completed 11 October 2026:

- All 28 automated tests passed, including five new checks for all 13 condition stories, local assets, licensing/source fields, coordinate bounds and static React rendering. Existing search, pathways, storage and export checks still pass.
- Strict TypeScript validation and whitespace/diff checks passed.
- A separate 6.1 Sol software/editorial pass reviewed the eight group A stories and artwork against cited sources. See CONDITION-JOURNEY-INDEPENDENT.md. This is not clinical review.
- The parent rendered and inspected all 23 group B spotlight frames as static SVG composites. Pulmonary valve and valve-close-up views fit their captions. Broadened the TAPVC atrial-opening focus because the exact opening is hidden. Moved Ebstein valve highlights lower to cover the long/displaced valve region and removed a falsely precise point. These changes still require specialist approval.
- Corrected VSD/PDA animated resting points to match the path endpoints, preventing a jump at the end of movement. Corrected the original aortic artwork link to the local vector; the BHF page is a medical source, not its creator.
- Print uses a dedicated full-story/source block rather than relying on closed details elements. Reduced-motion and keyboard handling were source-inspected. These checks do not replace browser testing.
- Production build is a required gate in the Sites packaging/deployment workflow.

Fresh mobile/desktop browser testing, actual animation playback, assistive technology and rendered print pagination remain unverified because the supported browser capability is unavailable. The previously approved normal/TGA feature is unchanged. All stories remain educational prototypes awaiting independent clinical review.
