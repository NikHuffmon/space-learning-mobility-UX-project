import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const templates=fileURLToPath(new URL('./',import.meta.url));
const source=path.join(templates,'map-story');
const args=process.argv.slice(2);
if(!args[0]||args.includes('--help')){
 console.log('Create a new independent story site:\n  node templates/create-site.mjs "../my-story"\n  node templates/create-site.mjs "../my-region" --regional\n\nThe destination must not exist. This copies files only; it does not initialize Git or publish anything.');
 process.exit(args.includes('--help')?0:1);
}
if(args.slice(1).some(arg=>arg!=='--regional'))throw Error('Unknown option. Use --regional or --help.');
const target=path.resolve(args[0]);
const relative=path.relative(source,target);
if(!relative||(!relative.startsWith('..'+path.sep)&&relative!=='..'&&!path.isAbsolute(relative)))throw Error('Choose a destination outside the starter folder.');
if(fs.existsSync(target))throw Error(`The destination already exists: ${target}. Choose a new folder; existing work will not be overwritten.`);
fs.mkdirSync(path.dirname(target),{recursive:true});
fs.cpSync(source,target,{recursive:true,errorOnExist:true,force:false,filter:entry=>!['node_modules','dist','.git'].includes(path.basename(entry))});
if(args.includes('--regional'))fs.copyFileSync(path.join(templates,'examples/regional-site.json'),path.join(target,'src/content/site.json'));
console.log(`Created ${args.includes('--regional')?'regional':'walking'} story site at ${target}\n\nNext:\n  cd "${target}"\n  npm ci\n  npm run dev\n\nStart with PROFESSOR_REVIEW_SHEET.md for editing instructions and AI prompts.\nEdit src/content/site.json and add your media to public/media.\nRead README.md and FIELD_GUIDE.md before publishing.`);
