import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
const root=fileURLToPath(new URL('../',import.meta.url));
const source=fs.readFileSync(path.join(root,'src/content/schema.ts'),'utf8');
const context={exports:{}};
vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,context);
const contentPath=path.resolve(root,process.argv[2]||'src/content/site.json');
let content;
try {content=JSON.parse(fs.readFileSync(contentPath,'utf8'));}
catch(error){console.error(`${contentPath} is not valid JSON:`,error.message);process.exit(1);}
const errors=Array.from(context.exports.validateContent(content));
if(!errors.length)for(const stop of content.stops)for(const media of [...stop.photos,...stop.audio]){
 if(/^https?:\/\//i.test(media.src))continue;
 const asset=path.resolve(root,'public',media.src);
 if(!fs.existsSync(asset)||!fs.statSync(asset).isFile())errors.push(`${stop.id}: media file not found: public/${media.src}`);
}
if(errors.length){console.error('Fix these fields in src/content/site.json:\n'+errors.map(e=>' - '+e).join('\n'));process.exit(1);}
console.log(`Content valid: ${content.stops.length} stops, ${content.sections.length} optional sections; all local media files exist.`);
