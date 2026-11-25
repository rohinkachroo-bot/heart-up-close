import {writeFileSync} from 'node:fs';
import {conditions, conditionSources} from '../content/conditions.ts';
import {guides, guideSources, glossary, support} from '../content/guides.ts';
import {diagramSources, childSources} from '../content/extra-sources.ts';
import {visualStorySources, conditionVisualStories} from '../content/condition-stories.ts';

// Bundle this script for Node before running so TypeScript module imports resolve.
const generated = '10 October 2026';
const safe = value => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (headers, rows) => [headers, headers.map(()=>'---'), ...rows].map(row=>'| '+row.map(safe).join(' | ')+' |').join('\n');
const sources = [...conditionSources,...guideSources,...diagramSources,...childSources,...visualStorySources];
const articles = [...conditions,...guides];
const inventory = `# Content inventory\n\nGenerated from current content modules on ${generated}. Independent clinical review pending. Counts describe this selected prototype, not an exhaustive congenital-heart reference.\n\n${conditions.length} condition articles; ${guides.length} other guides; ${glossary.length} glossary entries; ${support.length} support-directory entries; ${sources.length} source records. Body word counts include paragraphs and bullets. A guide tagged for children is for shared reading with a grown-up.\n\n`+
table(['ID','Title','Category','Audience','Stage tags','Body words','Review'],articles.map(a=>[a.id,a.title,a.category,a.audience.join(', '),a.stages.join(', '),a.sections.flatMap(s=>[...s.paragraphs,...(s.bullets||[])]).join(' ').split(/\s+/).length,a.review]))+
'\n\n## Glossary\n\n'+table(['Term','Explanation','Sources'],glossary.map(t=>[t.term,t.definition,t.sourceIds.join(', ')]))+
'\n\n## Support directory\n\n'+table(['Name','Region','Purpose','URL','Source'],support.map(s=>[s.name,s.region,s.description,`[Visit](${s.url})`,s.sourceId]))+
'\n\n## New learning surfaces\n\n'+table(['Surface','Scope'],[['Visual condition stories',Object.keys(conditionVisualStories).join(', ')],['Child condition stories',conditions.map(condition=>condition.id).join(', ')],['Section questions','All article sections; family-owned editable context'],['Reading progress','Optional, current-device saving only when enabled'],['Consultation PDF','First three questions, worksheet and remaining notes'],['Reviewer workspace','Local section comments and export; no clinical sign-off']]);
writeFileSync('docs/CONTENT-INVENTORY.md',inventory+'\n');
writeFileSync('docs/SOURCE-REGISTER.md',`# Source register\n\nGenerated from current modules on ${generated}. Access dates are actual source-check dates, not clinical sign-off. Original article dates are retained for the language-only revision. New diagram sources have their own dates. This is a register, not a new audit of every link.\n\n${sources.length} source records, ${new Set(sources.map(s=>s.url)).size} distinct URLs. Some URLs have more than one ID for separate attribution. Local and US sources do not establish a universal UK care pathway. See the review notes for source limitations.\n\n`+table(['Source ID','Publisher','Title and URL','Accessed','Topics'],sources.map(s=>[s.id,s.publisher,`[${s.title}](${s.url})`,s.accessed,s.topics.join('; ')]))+'\n');
console.log(`Recorded ${articles.length} articles and ${sources.length} source records.`);
