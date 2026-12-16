export type Photo={id:string;src:string;alt:string;caption:string;kind:string;author:string;license:string;licenseUrl:string;sourceUrl:string;changes:string};
export type AudioClip={id:string;title:string;src:string;credit:string;sourceUrl:string};
export type Stop={id:string;number?:number;overviewGroup?:string;title:string;location:string;date:string;coordinates:[number,number];text:string;readerNote:string;photos:Photo[];audio:AudioClip[];details:{heading:string;text:string}[];resources:{title:string;url:string}[]};
export type Section={id:string;title:string;description:string;stopIds:string[]};
export type SiteContent={
 schemaVersion:1;
 site:{title:string;tagline:string;introduction:string;homeTitle:string;homeDescription:string;organization:string;organizationUrl:string;resourcesUrl:string;accentColor:string;inkColor:string;aboutTitle:string;aboutParagraphs:string[]};
 map:{label:string;grouping:'proximity'|'by-group';stopZoom:number;maxZoom:number;overviewMaxZoom:number};
 layout:{sidebar:'left'|'right';autoAdvancePhotos:boolean;photoIntervalSeconds:number};
 sections:Section[];
 stops:Stop[];
};

// Shared by the build check and the browser. Errors point to the editable field.
export function validateContent(input:unknown):string[]{
 const errors:string[]=[];
 const object=(value:unknown,path:string):Record<string,unknown>=>{
  if(!value||typeof value!=='object'||Array.isArray(value)){errors.push(`${path}: expected an object`);return {};}
  return value as Record<string,unknown>;
 };
 const list=(value:unknown,path:string):unknown[]=>{if(!Array.isArray(value)){errors.push(`${path}: expected an array`);return [];}return value;};
 const text=(value:unknown,path:string,optional=false)=>{if(typeof value!=='string'||(!optional&&!value.trim()))errors.push(`${path}: enter text${optional?' (or an empty string)':''}`);};
 const link=(value:unknown,path:string,optional=false)=>{text(value,path,optional);if(typeof value==='string'&&value&& !/^https?:\/\/[^\s]+$/i.test(value))errors.push(`${path}: use a complete http:// or https:// address`);};
 const asset=(value:unknown,path:string)=>{
  text(value,path);
  if(typeof value==='string'&&!/^https?:\/\//i.test(value)&&(!value.startsWith('media/')||value.includes('..')||value.includes('\\')||/[?#]/.test(value)))errors.push(`${path}: use media/filename or a complete http(s) URL`);
  if(typeof value==='string'&&/^https?:\/\//i.test(value))link(value,path);
 };
 const root=object(input,'content');
 if(root.schemaVersion!==1)errors.push('schemaVersion: expected 1');
 const site=object(root.site,'site');
 for(const key of ['title','tagline','introduction','homeTitle','homeDescription','organization','aboutTitle'])text(site[key],`site.${key}`);
 for(const key of ['organizationUrl','resourcesUrl'])link(site[key],`site.${key}`,true);
 for(const key of ['accentColor','inkColor'])if(typeof site[key]!=='string'||!/^#[0-9a-f]{6}$/i.test(site[key] as string))errors.push(`site.${key}: use a six-digit hex color such as #cfae70`);
 list(site.aboutParagraphs,'site.aboutParagraphs').forEach((p,i)=>text(p,`site.aboutParagraphs[${i}]`));
 const map=object(root.map,'map');
 text(map.label,'map.label');
 if(!['proximity','by-group'].includes(String(map.grouping)))errors.push('map.grouping: use proximity or by-group');
 for(const key of ['stopZoom','maxZoom','overviewMaxZoom'])if(!Number.isInteger(map[key])||Number(map[key])<0||Number(map[key])>19)errors.push(`map.${key}: use an integer from 0 to 19`);
 if(Number(map.stopZoom)>Number(map.maxZoom)||Number(map.overviewMaxZoom)>Number(map.maxZoom))errors.push('map: stopZoom and overviewMaxZoom must not exceed maxZoom');
 const layout=object(root.layout,'layout');
 if(!['left','right'].includes(String(layout.sidebar)))errors.push('layout.sidebar: use left or right');
 if(typeof layout.autoAdvancePhotos!=='boolean')errors.push('layout.autoAdvancePhotos: use true or false');
 if(typeof layout.photoIntervalSeconds!=='number'||layout.photoIntervalSeconds<3||layout.photoIntervalSeconds>60)errors.push('layout.photoIntervalSeconds: choose 3 through 60 seconds');
 const ids=new Set<string>();
 const stops=list(root.stops,'stops');
 if(!stops.length)errors.push('stops: add at least one stop');
 stops.forEach((item,i)=>{
  const path=`stops[${i}]`,s=object(item,path);
  if(typeof s.id!=='string'||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.id))errors.push(`${path}.id: use a unique lowercase-name-with-hyphens`);
  else {if(ids.has(s.id))errors.push(`${path}.id: duplicate ${s.id}`);ids.add(s.id);}
  for(const key of ['title','location','date','text'])text(s[key],`${path}.${key}`);
  text(s.readerNote,`${path}.readerNote`,true);
  if(s.overviewGroup!==undefined)text(s.overviewGroup,`${path}.overviewGroup`);
  const coords=list(s.coordinates,`${path}.coordinates`);
  if(coords.length!==2||coords.some(c=>typeof c!=='number'||!Number.isFinite(c))||Math.abs(Number(coords[0]))>90||Math.abs(Number(coords[1]))>180)errors.push(`${path}.coordinates: use [latitude, longitude] within valid ranges`);
  const mediaIds=new Set<string>();
  list(s.photos,`${path}.photos`).forEach((item,j)=>{
   const p=object(item,`${path}.photos[${j}]`),label=`${path}.photos[${j}]`;
   for(const key of ['id','alt','caption','kind','author','license'])text(p[key],`${label}.${key}`);
   if(typeof p.id==='string'){if(mediaIds.has(p.id))errors.push(`${label}.id: duplicate media ID`);mediaIds.add(p.id);}
   text(p.changes,`${label}.changes`,true);asset(p.src,`${label}.src`);
   link(p.sourceUrl,`${label}.sourceUrl`,true);link(p.licenseUrl,`${label}.licenseUrl`,true);
  });
  list(s.audio,`${path}.audio`).forEach((item,j)=>{
   const a=object(item,`${path}.audio[${j}]`),label=`${path}.audio[${j}]`;
   for(const key of ['id','title','credit'])text(a[key],`${label}.${key}`);
   if(typeof a.id==='string'){if(mediaIds.has(a.id))errors.push(`${label}.id: duplicate media ID`);mediaIds.add(a.id);}
   asset(a.src,`${label}.src`);link(a.sourceUrl,`${label}.sourceUrl`,true);
  });
  list(s.details,`${path}.details`).forEach((item,j)=>{const d=object(item,`${path}.details[${j}]`);text(d.heading,`${path}.details[${j}].heading`);text(d.text,`${path}.details[${j}].text`);});
  list(s.resources,`${path}.resources`).forEach((item,j)=>{const r=object(item,`${path}.resources[${j}]`);text(r.title,`${path}.resources[${j}].title`);link(r.url,`${path}.resources[${j}].url`);});
 });
 const sectionIds=new Set<string>();
 list(root.sections,'sections').forEach((item,i)=>{
  const path=`sections[${i}]`,s=object(item,path);
  if(typeof s.id!=='string'||s.id==='all'||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.id))errors.push(`${path}.id: use a unique lowercase ID other than all`);
  else {if(sectionIds.has(s.id))errors.push(`${path}.id: duplicate ID`);sectionIds.add(s.id);}
  text(s.title,`${path}.title`);text(s.description,`${path}.description`,true);
  const members=list(s.stopIds,`${path}.stopIds`);
  if(!members.length)errors.push(`${path}.stopIds: include at least one stop ID`);
  if(new Set(members).size!==members.length)errors.push(`${path}.stopIds: duplicate stop ID`);
  members.forEach(id=>{if(typeof id!=='string'||!ids.has(id))errors.push(`${path}.stopIds: unknown stop ${String(id)}`);});
 });
 return errors;
}
