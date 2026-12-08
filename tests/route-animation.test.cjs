const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const context={exports:{}};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/routeAnimation.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const {createRoutePainter}=context.exports;
function fixture(){
 let now=0,id=0,position=0;
 const queued=new Map(),painted=[];
 const painter=createRoutePainter(()=>painted.push(position),()=>now,callback=>{queued.set(++id,callback);return id;},frame=>queued.delete(frame));
 return {painter,queued,painted,step(time,value){now=time;position=value;const callbacks=[...queued.values()];queued.clear();callbacks.forEach(callback=>callback(time));}};
}
test('route follows intermediate CSS positions without more Leaflet events',()=>{
 const f=fixture();f.painter.invalidate();
 f.step(0,0);f.step(100,40);f.step(200,85);f.step(250,100);f.step(360,100);
 assert.deepEqual(f.painted,[0,40,85,100,100]);
 assert.equal(f.queued.size,0);
});
test('camera events coalesce and extend tracking for long or interrupted moves',()=>{
 const f=fixture();f.painter.invalidate();f.painter.invalidate();
 assert.equal(f.queued.size,1);
 f.step(300,10);f.painter.invalidate();f.step(600,30);
 assert.equal(f.queued.size,1);
 f.step(660,40);assert.equal(f.queued.size,0);
});
test('unmount cancels pending route work',()=>{
 const f=fixture();f.painter.invalidate();f.painter.dispose();
 assert.equal(f.queued.size,0);f.painter.invalidate();f.step(100,1);
 assert.deepEqual(f.painted,[]);
});
