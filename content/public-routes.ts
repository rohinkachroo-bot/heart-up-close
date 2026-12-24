import {isDuplicateGlossary} from './glossary-discovery';
import {conditions} from './conditions';
import {guides,glossary} from './guides';
import {glossaryId} from './guide-search';
import {publicViews,pageDetails,siteOrigin} from './page-details';
import {routeHref,type SiteRoute} from './navigation';

const articles=[...conditions,...guides];
const articlesById=new Map(articles.map(article=>[article.id,article]));

// One catalogue for the sitemap, build-time HTML and crawler verification.
export const publicRoutes:SiteRoute[]=[
 ...publicViews.map(view=>({view,id:'',q:''})),
 ...articles.filter(a=>a.id!=='normal-circulation').map(a=>({view:'article',id:a.id,q:''})),
 ...glossary.map(term=>({view:'glossary',id:glossaryId(term.term),q:''})),
];
const publicRoutesByPath=new Map(publicRoutes.map(route=>[routeHref(route.view,route.id),route]));
export const publicPaths=[...publicRoutesByPath.keys()];
export const sitemapRoutes=publicRoutes.filter(route=>!isDuplicateGlossary(route));
export function publicMetadata(route:SiteRoute){return pageDetails(route,route.view==='article'?articlesById.get(route.id):undefined);}

export const seoMetadataUpdated='2026-12-24';

export function sitemapLastChecked(route:SiteRoute){
 const id=route.view==='heart'?'normal-circulation':route.view==='article'?route.id:undefined;
 const checked=id?articlesById.get(id)?.checked:undefined;
 if(!checked)return undefined;
 return checked>seoMetadataUpdated?checked:seoMetadataUpdated;
}

export function sitemapXml(buildDate=new Date().toISOString().slice(0,10)){
 const entries=sitemapRoutes.map(route=>
  `  <url><loc>${siteOrigin}${routeHref(route.view,route.id)}</loc><lastmod>${sitemapLastChecked(route)??buildDate}</lastmod></url>`);
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join('\n')+'\n</urlset>\n';
}
