import {site} from './data';
export const dynamic='force-static';
export default function sitemap(){return [{url:site+'/',lastModified:'2026-12-02',changeFrequency:'monthly' as const,priority:1}]}
