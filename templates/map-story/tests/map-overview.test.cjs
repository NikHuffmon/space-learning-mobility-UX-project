const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const context={exports:{},require:()=>({point:(x,y)=>({x,y})})};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/mapOverview.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const {overviewOptions}=context.exports;
function map(){
 return {minimum:19,size:{x:1400,y:900},setMinZoom(value){this.minimum=value;},getSize(){return this.size;},getBoundsZoom(bounds,inside,padding){this.padding=padding;return Math.max(this.minimum,this.size.x<600?12:15);}};
}
test('old desktop zoom-out limit cannot prevent a smaller screen from fitting',()=>{
 const instance=map();
 assert.equal(overviewOptions(instance,{},true).maxZoom,15);
 instance.size={x:390,y:460};
 const options=overviewOptions(instance,{},true);
 assert.equal(options.maxZoom,12);
 assert.equal(instance.minimum,12);
 assert.ok(options.padding[0]<60);
});
test('other sections can fit smaller screens and keep a wider manual overview',()=>{
 const instance=map();instance.size={x:450,y:520};
 assert.equal(overviewOptions(instance,{},false).maxZoom,12);
 assert.equal(instance.minimum,11);
 instance.size={x:1500,y:950};
 assert.equal(overviewOptions(instance,{},false).maxZoom,15);
 assert.equal(instance.minimum,14);
});
