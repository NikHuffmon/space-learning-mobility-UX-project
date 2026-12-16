import type { Section } from './content/schema';
export function storyIndices(theme:string,ids:string[],sections:Section[]):number[]{
 const section=sections.find(s=>s.id===theme);
 return section?section.stopIds.map(id=>ids.indexOf(id)).filter(i=>i>=0):ids.map((_,i)=>i);
}
export function readSelection(hash:string,ids:string[],sections:Section[]){
 const query=new URLSearchParams(hash.split('?')[1]);
 const requested=query.get('theme')||'all';
 const theme=sections.some(s=>s.id===requested)?requested:'all';
 const indices=storyIndices(theme,ids,sections);
 const index=ids.indexOf(query.get('stop')||'');
 return {theme,active:indices.includes(index)?index:indices[0]};
}
export function exploreHash(theme:string,id:string){
 const query=new URLSearchParams({stop:id});
 if(theme!=='all')query.set('theme',theme);
 return `#/explore?${query}`;
}
