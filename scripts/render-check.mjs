import {chromium} from 'playwright'
import fs from 'node:fs'
import sharp from 'sharp'
const base=process.argv[2]||'http://localhost:3030';const count=Number(process.argv[3]||10);const dir='.render/day_1';fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1600,height:900}});const errors=[];const issues=[];
await page.addInitScript(()=>localStorage.setItem('slidev-wake-lock','false'));
page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
for(let i=1;i<=count;i++){
 await page.goto(`${base}/${i}`,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);
 const root=page.locator('.slidev-page').filter({visible:true}).first();
 const slide=page.locator('.slidev-layout').filter({visible:true}).first();
 const findings=await slide.evaluate(el=>{const box=el.getBoundingClientRect();const found=[];for(const x of el.querySelectorAll('h1,h2,p,li,table,pre,svg,img,.claim')){const b=x.getBoundingClientRect();if(b.width&&b.height&&(b.bottom>box.bottom+2||b.right>box.right+2||b.left<box.left-2))found.push(`outside canvas: ${x.tagName} ${x.textContent.slice(0,60)}`);if(x.scrollHeight>x.clientHeight+3&&getComputedStyle(x).overflowY==='hidden')found.push('clipped '+x.tagName)}const main=el.querySelector('main'),footer=el.querySelector('footer');if(main&&footer&&main.scrollHeight>main.clientHeight+3)found.push('main content overflow');return found});
 issues.push(...findings.map(x=>`slide ${i}: ${x}`));await slide.screenshot({path:`${dir}/${i}.png`});
}
const tiles=await Promise.all(Array.from({length:count},async(_,i)=>({input:await sharp(`${dir}/${i+1}.png`).resize(480,270).png().toBuffer(),left:i%2*480,top:Math.floor(i/2)*270})));
await sharp({create:{width:960,height:Math.ceil(count/2)*270,channels:3,background:'white'}}).composite(tiles).png().toFile(`${dir}/contact.png`);
await browser.close();fs.writeFileSync(`${dir}/report.json`,JSON.stringify({errors,issues},null,2));console.log({errors,issues});if(errors.length||issues.length)process.exitCode=1;
