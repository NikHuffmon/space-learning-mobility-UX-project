import raw from './content/site.json';
import { validateContent, type SiteContent, type Stop } from './content/schema';
export type { Stop,Photo,AudioClip } from './content/schema';
const errors=validateContent(raw);
if(errors.length)throw new Error('Check src/content/site.json:\n'+errors.join('\n'));
export const siteContent=raw as unknown as SiteContent;
export const assetUrl=(src:string)=>/^https?:\/\//i.test(src)?src:`${import.meta.env.BASE_URL}${src}?v=${__APP_VERSION__}`;
export const allStops:Stop[]=siteContent.stops.map((stop,index)=>({...stop,number:index+1,photos:stop.photos.map(photo=>({...photo,src:assetUrl(photo.src)})),audio:stop.audio.map(clip=>({...clip,src:assetUrl(clip.src)}))}));
