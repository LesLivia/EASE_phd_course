import fs from 'node:fs'
import path from 'node:path'
import {chromium} from 'playwright'
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs'
import {execFileSync} from 'node:child_process'
const dir=path.resolve('slides/day_1/export');const out=path.resolve('.render/exports');fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1600,height:900}});await page.addInitScript(()=>localStorage.setItem('slidev-wake-lock','false'));
await page.route('https://**',r=>r.abort());await page.route('http://**',r=>r.abort());await page.goto('file://'+dir+'/day-1-slides.html');await page.waitForTimeout(1500);await page.screenshot({path:out+'/offline-html.png'});
const pdf=await getDocument({data:new Uint8Array(fs.readFileSync(dir+'/day-1-slides.pdf')),useSystemFonts:true}).promise;
for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);const viewport=p.getViewport({scale:1.6});const {createCanvas}=await import('@napi-rs/canvas');const canvas=createCanvas(viewport.width,viewport.height);await p.render({canvasContext:canvas.getContext('2d'),viewport}).promise;fs.writeFileSync(`${out}/pdf-${i}.png`,canvas.toBuffer('image/png'))}
const summary={pdfPages:pdf.numPages};
for(const name of ['pptx','pptx-editable']){const file=`${dir}/${name === 'pptx' ? 'day-1-slides.pptx' : 'day-1-slides-editable.pptx'}`;const list=execFileSync('unzip',['-Z1',file],{encoding:'utf8'}).split('\n');const slides=list.filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n));summary[name]=slides.map(n=>{const xml=execFileSync('unzip',['-p',file,n],{encoding:'utf8'});return {slide:n,textRuns:(xml.match(/<a:t>/g)||[]).length,pictures:(xml.match(/<p:pic>/g)||[]).length}});if(name==='pptx'){const image=list.find(n=>/^ppt\/media\/image-1\./.test(n))||list.find(n=>n.startsWith('ppt/media/'));if(image)fs.writeFileSync(out+'/pptx-first.png',execFileSync('unzip',['-p',file,image]));}}
const pngs=execFileSync('unzip',['-Z1',`${dir}/day-1-slides.pptx`],{encoding:'utf8'}).split('\n').filter(n=>/^ppt\/media\/.+\.png$/.test(n));
for(let i=0;i<pngs.length;i++)fs.writeFileSync(`${out}/pptx-${i+1}.png`,execFileSync('unzip',['-p',`${dir}/day-1-slides.pptx`,pngs[i]]));
summary.imagePptxBackgrounds=pngs.length;
fs.writeFileSync(out+'/report.json',JSON.stringify(summary,null,2));console.log(summary);await browser.close();
