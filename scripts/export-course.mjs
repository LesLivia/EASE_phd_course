import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {prepare} from './validate-slides.mjs'
const format=process.argv[2]||'pdf';const selected=process.argv[3];
const files=selected?[selected]:[1,2,3,4,5].map(d=>`slides/day_${d}/slides.md`).filter(f=>fs.existsSync(f));
for(const file of files){prepare(file);const dir=file.replace('/slides.md','/export');fs.mkdirSync(dir,{recursive:true});const extension=format.startsWith('pptx')?'pptx':format;const r=spawnSync('node_modules/.bin/slidev',['export',file,'--format',format,'--output',`${dir}/demo-${format}.${extension}`,'--with-clicks','false'],{stdio:'inherit'});if(r.status)process.exit(r.status)}
