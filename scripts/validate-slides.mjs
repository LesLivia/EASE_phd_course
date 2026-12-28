import fs from 'node:fs'
import path from 'node:path'
import {Cite} from '@citation-js/core'
import '@citation-js/plugin-bibtex'
export function prepare(file) {
 const text=fs.readFileSync(file,'utf8');const bib=path.join(path.dirname(file),'references.bib');
 const entries=Object.fromEntries(new Cite(fs.readFileSync(bib,'utf8')).data.map(e=>[e.id,e]));
 const keys=[...text.matchAll(/<(?:Cite|References)\s+keys="([^"]+)"/g)].flatMap(m=>m[1].split(','));
 const missing=keys.filter(k=>!entries[k]);if(missing.length)throw Error('Unresolved citations: '+missing.join(','));
 fs.writeFileSync('slides/theme/bibliography.json',JSON.stringify(entries,null,2));
 console.log(`${file}: ${new Set(keys).size} bibliography keys resolved`);return text;
}
if(process.argv[1].endsWith('validate-slides.mjs'))prepare(process.argv[2]||'slides/day_1/slides.md')
