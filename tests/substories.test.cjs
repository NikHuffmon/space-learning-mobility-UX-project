const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const source=fs.readFileSync('src/subStories.ts','utf8');
const context={exports:{},URLSearchParams};
vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const {storyIndices,readExploreSelection,exploreHash,subStories}=context.exports;
const ids=['church','rosa-parks','library','cross-keys','fifth-avenue','courthouse','jail'];
const list=value=>Array.from(value);
test('themes have supported places and preserve their editorial sequence',()=>{
 for(const group of subStories){assert.equal(new Set(group.stopIds).size,group.stopIds.length);assert.ok(group.stopIds.every(id=>ids.includes(id)));assert.deepEqual(list(storyIndices(group.id,ids)).map(i=>ids[i]),list(group.stopIds));}
});
test('all places and unknown themes safely restore the chapter',()=>{
 assert.deepEqual(list(storyIndices('all',ids)),[0,1,2,3,4,5,6]);
 assert.deepEqual(list(storyIndices('missing',ids)),[0,1,2,3,4,5,6]);
 assert.equal(readExploreSelection('#/explore?theme=missing&stop=jail',ids).theme,'all');
});
test('deep links preserve a matching stop and select the first when outside the theme',()=>{
 assert.equal(readExploreSelection('#/explore?theme=sit-ins&stop=fifth-avenue',ids).active,4);
 assert.equal(readExploreSelection('#/explore?theme=sit-ins&stop=church',ids).active,3);
 assert.equal(readExploreSelection('#/explore?theme=march&stop=unknown',ids).active,5);
});
test('one-stop themes have no neighboring places to navigate to',()=>{
 const indices=list(storyIndices('music',ids));assert.deepEqual(indices,[6]);assert.equal(indices.indexOf(6),0);assert.equal(indices[1],undefined);
});
test('shared URLs round-trip every sub-story place',()=>{
 for(const theme of ['all',...subStories.map(s=>s.id)])for(const i of storyIndices(theme,ids)){
  const result=readExploreSelection(exploreHash(theme,ids[i]),ids);assert.equal(result.theme,theme);assert.equal(result.active,i);
 }
});
