import {allowPublicIndexing,pageRobots} from '../../content/indexing';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Site from '../../components/heart/Site';
import {conditions} from '../../content/conditions';
import {guides} from '../../content/guides';
import {routeFromLocation} from '../../content/navigation';
import {pageDetails,siteName,siteOrigin} from '../../content/page-details';
import {publicPaths} from '../../content/public-routes';
const socialImage=siteOrigin+'/heart-up-close-social.png';
const staticPaths=[...publicPaths,'/journal','/bookmarks','/review','/search'];
type Props={params:Promise<{segments?:string[]}>};
export const dynamicParams=false;
export function generateStaticParams(){
 return staticPaths.map(path=>({segments:path==='/'?[]:path.slice(1).split('/').map(decodeURIComponent)}));
}
async function resolve({params}:Props){
 const {segments}=await params;
 const pathname='/'+(segments??[]).map(encodeURIComponent).join('/');
 const route=routeFromLocation(pathname);
 const article=route.view==='article'?[...conditions,...guides].find(item=>item.id===route.id):undefined;
 if(route.view==='not-found'||route.view==='article'&&!article)notFound();
 return {route,article};
}
export async function generateMetadata(props:Props):Promise<Metadata>{
 const {route,article}=await resolve(props);
 const {title,description,canonicalUrl,publicPage}=pageDetails(route,article);
 return {
  // These URLs are absolute: resolving against metadataBase in Vinext strips the root slash.
  title,description,alternates:{canonical:canonicalUrl},
  openGraph:{title,description,url:canonicalUrl,siteName,locale:'en_GB',type:article?'article':'website',images:[{url:socialImage,width:1200,height:630,alt:'Heart Up Close — support for families living with congenital heart conditions'}]},
  twitter:{card:'summary_large_image',title,description,images:[socialImage]},
  robots:pageRobots(route,publicPage,allowPublicIndexing()),
 };
}
export default async function Page(props:Props){
 const {route}=await resolve(props);
 return <Site initialRoute={route} allowIndexing={allowPublicIndexing()}/>;
}
