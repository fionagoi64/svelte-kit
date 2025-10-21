import { cards } from '$lib/constants/data';


export const prerender = true; // SSG for index


export function load() {
// small dataset: return at build time
return { cards };
}