// Editorial groupings of the current chapter, not an exhaustive merge of the archive.
// A place can belong to more than one sub-story; original marker numbers stay stable.
export const subStories = [
  {id:'organizing',label:'Organizing & community',stopIds:['church','rosa-parks','library']},
  {id:'sit-ins',label:'Segregation & sit-ins',stopIds:['cross-keys','fifth-avenue']},
  {id:'march',label:'The march & justice',stopIds:['courthouse','jail']},
  {id:'music',label:'Music & solidarity',stopIds:['jail']},
];

// Each sub-story owns its sequence; map numbers remain tied to chapter places.
export function storyIndices(theme:string, ids:string[]):number[] {
  const group=subStories.find(item=>item.id===theme);
  const indices=group?group.stopIds.map(id=>ids.indexOf(id)).filter(i=>i>=0):ids.map((_,i)=>i);
  return indices.length?indices:ids.map((_,i)=>i);
}
export function readExploreSelection(hash:string, ids:string[]) {
  const query=new URLSearchParams(hash.split('?')[1]);
  const requestedTheme=query.get('theme');
  const theme=subStories.some(item=>item.id===requestedTheme)?requestedTheme!:'all';
  const indices=storyIndices(theme,ids);
  const requestedStop=ids.indexOf(query.get('stop')||'');
  return {theme,active:indices.includes(requestedStop)?requestedStop:indices[0]};
}
export function exploreHash(theme:string,id:string) {
  const query=new URLSearchParams({stop:id});
  if(theme!=='all')query.set('theme',theme);
  return `#/explore?${query}`;
}
