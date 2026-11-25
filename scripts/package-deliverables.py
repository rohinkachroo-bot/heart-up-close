"""Create the review pack and a clean, dependency-free source snapshot."""
from pathlib import Path
import zipfile
root = Path(__file__).resolve().parents[1]
sections = ['CLINICIAN-REVIEW.md', 'CONTENT-INVENTORY.md', 'SOURCE-REGISTER.md', 'CONDITION-REVIEW.md', 'GUIDE-REVIEW.md', 'INDEPENDENT-CONDITION-REVIEW.md', 'INDEPENDENT-EDITORIAL-REVIEW.md', 'TEST-RESULTS.md', 'BROWSER-QA.md']
for optional in ['TGA-LEFT-LOOP.md', 'AVSD-REWORK.md', 'PDA-REWORK.md', 'BRAND-UPDATE.md', 'SIMPLE-NOTEBOOK.md', 'DEVICE-NOTEBOOK.md', 'SITE-SIMPLIFICATION.md', 'VALVE-VISUALS.md', 'CONCISE-PAGES.md', 'PARENT-QUALITY-OF-LIFE.md', 'FLOW-MAP-UPGRADE.md', 'PARENT-EXPERIENCE.md', 'SPACING-POLISH.md', 'PLAIN-LANGUAGE.md', 'VISUAL-STORIES.md', 'LEARNING-UPGRADE.md', 'INDEPENDENT-UPGRADE-REVIEW.md', 'INDEPENDENT-STORY-REVIEW.md', 'UPGRADE-VERIFICATION.md', 'FLOW-ANIMATION.md', '3D-ASSET-RECORD.md', '3D-ANIMATION.md', 'BLOOD-STORY.md', 'CONDITION-ART-A.md', 'CONDITION-ART-B.md', 'CONDITION-JOURNEY-REVIEW.md', 'CONDITION-JOURNEY-INDEPENDENT.md']:
    if (root / 'docs' / optional).exists():
        sections.append(optional)
parts = ['# Heart Up Close — first-edition review bundle\n\nEducational prototype. Independent clinical review pending.\n\nThis bundle combines the review instructions, content inventory, evidence register and actual verification record.']
for name in sections:
    file = root / 'docs' / name
    if not file.exists():
        raise SystemExit(f'Missing required review record: {name}')
    parts.append('\n\n---\n\n' + file.read_text())
parts.append('\n\n---\n\n# Source code and setup\n\n' + (root / 'README.md').read_text())
(root / 'public' / 'clinician-review-pack.md').write_text('\n'.join(parts))
archive = root / 'public' / 'heart-up-close-source.zip'
dirs = ['app', 'components', 'content', 'docs', 'tests', 'lib', 'hooks', 'public', 'db', 'drizzle', 'vendor', 'scripts', 'build', '.openai']
files = ['README.md', 'package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', 'tsconfig.json', 'vite.config.ts', 'next.config.ts', 'postcss.config.mjs', 'eslint.config.mjs', 'cloudflare-env.d.ts', 'components.json', 'drizzle.config.ts', '.gitignore', '.npmrc']
paths = [root / x for x in files if (root / x).exists()]
for directory in dirs:
    paths += [p for p in (root / directory).rglob('*') if p.is_file() and p != archive and not p.name.endswith('-source.zip') and '__pycache__' not in p.parts and p.suffix != '.pyc']
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(set(paths)):
        z.write(p, Path('heart-up-close') / p.relative_to(root))
print(f'Review pack: {(root / "public" / "clinician-review-pack.md").stat().st_size:,} bytes')
print(f'Source archive: {archive.stat().st_size:,} bytes; {len(paths)} files')
