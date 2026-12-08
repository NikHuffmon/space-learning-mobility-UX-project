const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const source=fs.readFileSync('src/subStories.ts','utf8');
const context={exports:{},URLSearchParams};
vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const {storyIndices,readExploreSelection,exploreHash,subStories}=context.exports;
const themeContext={exports:{}};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/nashvilleThemes.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,themeContext);
const {educationStops,jssStops}=themeContext.exports;
const ids=['church','rosa-parks','library','cross-keys','fifth-avenue','courthouse','jail',...educationStops.map(s=>s.id),...jssStops.map(s=>s.id)];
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

test('Education and JSS are isolated themes with correct optional media',()=>{
 assert.equal(storyIndices('education',ids).length,8);
 assert.equal(storyIndices('jss-walk',ids).length,11);
 assert.equal(educationStops.flatMap(s=>s.sourceRecordIds).length,35);
 assert.equal(jssStops.flatMap(s=>s.audio).length,12);
 assert.ok(jssStops.every(s=>s.audio.length>0));
 assert.ok(educationStops.every(s=>s.photos.length===1&&!s.audio));
 for(const s of jssStops)for(const clip of s.audio)assert.ok(fs.existsSync('public/'+clip.src));
 assert.equal(new Set(ids).size,ids.length);
});

test('theme photos have local assets and complete, linked credits',()=>{
 const photos=[...educationStops,...jssStops].flatMap(s=>s.photos);
 assert.equal(photos.length,15);
 assert.equal(jssStops.find(s=>s.id==='jss-lorenzo').photos[0].license,'Project collection');
 for(const photo of photos){
  assert.ok(fs.existsSync('public/'+photo.src),photo.src);
  assert.ok(fs.readFileSync('public/'+photo.src).subarray(0,2).equals(Buffer.from([0xff,0xd8])));
  for(const field of ['id','alt','caption','kind','author','license','changes'])assert.ok(photo[field]?.trim(),field);
  for(const field of ['sourceUrl','licenseUrl'])assert.equal(new URL(photo[field]).protocol,'https:');
 }
});
test('Education includes Pearl-Cohn and all four Nashville HBCUs without inventing archive IDs',()=>{
 const pearl=educationStops.find(s=>s.id==='edu-pearl');
 assert.deepEqual(list(pearl.sourceRecordIds),['150','151','154']);
 assert.ok(pearl.coordinates[1]<educationStops[0].coordinates[1],'Pearl-Cohn is west of Fisk');
 assert.ok(pearl.readerNote.includes('current Pearl-Cohn'));
 assert.ok(pearl.details[0].text.includes('613 17th'));
 for(const id of ['edu-tsu','edu-american-baptist']){
  const stop=educationStops.find(s=>s.id===id);assert.ok(stop);
  assert.equal(stop.sourceRecordIds.length,0);assert.ok(stop.resources.length>=2);
 }
 assert.deepEqual(list(educationStops.map(s=>s.number)),[1,2,3,4,5,6,7,8]);
});
