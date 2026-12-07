import {conditions} from '../../content/conditions';
import {pageDetails,siteName} from '../../content/page-details';
import {sourceRecords} from '../../content/source-register';

const coreHubs=['start','heart','conditions','hospital','children','life','support','help','glossary','sources','about'];
const link=({name,url,description}:ReturnType<typeof pageDetails>)=>`- [${name}](${url}): ${description}`;
const body=[
 `# ${siteName}`,
 `> Heart Up Close is a UK educational prototype that explains congenital heart conditions in plain English for families, with interactive blood-flow diagrams and a child explorer for ages 6–10. It also offers a privacy-first Family Journal that stores entries on the family's device and a transparent register of ${sourceRecords.length} sources; independent clinical review is pending, and the site is not medical advice.`,
 '## Core hubs\n\n'+coreHubs.map(view=>link(pageDetails({view,id:'',q:''}))).join('\n'),
 '## Congenital heart condition guides\n\n'+conditions.map(article=>link(pageDetails({view:'article',id:article.id,q:''},article))).join('\n'),
].join('\n\n')+'\n';

export const dynamic='force-static';

export function GET(){
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
