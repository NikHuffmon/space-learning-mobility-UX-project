const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
function load(file,globals={}){const context={exports:{},...globals};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);return context.exports;}
const {validateContent}=load('src/content/schema.ts');
const sample=JSON.parse(fs.readFileSync('src/content/site.json'));
const errors=value=>Array.from(validateContent(value));
test('walking and regional examples have complete, valid content',()=>{
 assert.deepEqual(errors(sample),[]);
 assert.deepEqual(errors(JSON.parse(fs.readFileSync('examples/regional-site.json'))),[]);
});
test('content rejects duplicate IDs, invalid positions, and unknown section stops',()=>{
 const content=structuredClone(sample);
 content.stops[1].id=content.stops[0].id;
 content.stops[0].coordinates=[120,0];
 content.sections=[{id:'section',title:'Section',description:'Sample',stopIds:['missing']}];
 const result=errors(content).join('\n');
 assert.match(result,/duplicate/i);assert.match(result,/latitude|coordinates/i);assert.match(result,/unknown|missing/i);
});
test('media may be omitted, but local asset paths cannot escape the media folder',()=>{
 const content=structuredClone(sample);
 content.stops[0].photos=[];content.stops[0].audio=[];
 assert.deepEqual(errors(content),[]);
 content.stops[1].photos[0].src='media/../../secret.jpg';
 assert.ok(errors(content).some(error=>error.includes('media/filename')));
});
const {readSelection}=load('src/selection.ts',{URLSearchParams});
test('shared links honor the selected section and recover from an unrelated stop',()=>{
 const ids=['one','two','three'],sections=[{id:'nearby',stopIds:['two','three']}];
 assert.equal(readSelection('#/explore?theme=nearby&stop=three',ids,sections).active,2);
 assert.equal(readSelection('#/explore?theme=nearby&stop=one',ids,sections).active,1);
 assert.equal(readSelection('#/explore?theme=removed&stop=one',ids,sections).theme,'all');
});
