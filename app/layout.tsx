import {siteName} from '../content/page-details';
import type {Metadata,Viewport} from 'next';
import './globals.css';
import '../components/heart/tools.css';
import '../components/heart/site-motion.css';
import '../components/heart/page-header.css';
export const viewport:Viewport={
 colorScheme:'light',
};
export const metadata:Metadata={
 icons:{icon:[{url:'/favicon-heart-up-close.ico',sizes:'any'},{url:'/favicon-heart-up-close-16.png',sizes:'16x16',type:'image/png'},{url:'/favicon-heart-up-close-32.png',sizes:'32x32',type:'image/png'},{url:'/favicon-heart-up-close.svg',type:'image/svg+xml'}],apple:'/apple-touch-icon-heart-up-close.png'},
 openGraph:{siteName},
 other:{'text-scale':'scale'},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en-GB"><head><link rel="preload" href="/fonts/heart-up-close-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body>
  {children}
  {/* Cloudflare Web Analytics */}
  <script type="module" async fetchPriority="low" referrerPolicy="no-referrer" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({token:'189ab401e92c43e18513666f3e6a4ca8'})}/>
 </body></html>;
}
