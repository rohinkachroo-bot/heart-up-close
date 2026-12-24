import type {SiteRoute} from './navigation';

// Public production launch is indexable; preview/dev can explicitly opt out.
export function allowPublicIndexing(){return process.env.NODE_ENV==='production'&&process.env.NEXT_PUBLIC_ALLOW_INDEXING!=='false';}

export function pageRobots(_route:SiteRoute,publicPage:boolean,enabled:boolean){
 const follow=enabled&&publicPage;
 return {index:follow,follow};
}
