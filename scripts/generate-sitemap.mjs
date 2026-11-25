import {writeFileSync} from 'node:fs';
import {sitemapXml} from './public-route-data.mjs';
writeFileSync(new URL('../public/sitemap.xml',import.meta.url),sitemapXml());
