import fs from 'node:fs'
import {prepare} from './validate-slides.mjs'
for(let day=1;day<=5;day++){const file=`slides/day_${day}/slides.md`;if(fs.existsSync(file))prepare(file);else console.log(`Day ${day}: no Slidev deck yet`)}
