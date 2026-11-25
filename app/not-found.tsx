import Link from 'next/link';
export default function NotFound(){
 return <main className="page-main"><section className="panel"><p className="eyebrow">Page not found</p><h1>We could not find that page</h1><p>The address may have changed. You can return to the home page or browse the heart guides.</p><div className="button-row"><Link className="button" href="/conditions">Browse heart conditions</Link><Link className="quiet-link" href="/">Back to home</Link></div></section></main>;
}
