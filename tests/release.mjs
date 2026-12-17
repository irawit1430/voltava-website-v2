import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root=path.resolve("out");
const origin=process.env.PREVIEW_URL || "https://voltava.test";
const routes=[...fs.readFileSync("out/sitemap.xml","utf8").matchAll(/<loc>https:\/\/voltava.in(.*?)<\/loc>/g)].map(m=>m[1]||"/");
assert.equal(new Set(routes).size,23);
const browser=await chromium.launch({channel:"chrome",headless:true});
const issues=new Set(), links=new Set(), titles=new Set(), ids=new Map(), external=new Set();
const screen=process.env.SCREEN_DIR;
if(screen) fs.mkdirSync(screen,{recursive:true});
try {
for (const width of [1440,768,390]) {
 const c=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
 await c.route("**/*", async r=>{
  const u=new URL(r.request().url());
  if(!["GET","HEAD"].includes(r.request().method())){issues.add("unexpected request "+r.request().method()+" "+u.pathname);return r.abort()}
  if(u.origin!==origin) return r.abort();
  if(process.env.PREVIEW_URL) return r.continue();
  let f=path.resolve(root,"."+decodeURIComponent(u.pathname));
  if(f!==root&&!f.startsWith(root+path.sep))return r.abort();
  if(f===root)f+="/index.html";else if(fs.existsSync(f+".html"))f+=".html";
  if(!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404});
  return r.fulfill({path:f});
 });
 async function inspect(route){
  const p=await c.newPage();
  p.on("pageerror",e=>issues.add(route+" "+e.message.slice(0,120)));
  p.on("response",r=>{if(r.status()>=400 && !r.url().includes(".txt?"))issues.add(route+" "+r.status()+" "+r.url())});
  const response=await p.goto(origin+route,{timeout:60000});
  assert.equal(response.status(),200);
  await p.waitForTimeout(300);
  const data=await p.evaluate(()=>{
   const all=s=>[...document.querySelectorAll(s)];
   return {width:document.documentElement.scrollWidth,title:document.title,h:all("h1").length,
    desc:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,
    ids:all("[id]").map(x=>x.id),hrefs:all("a[href]").map(x=>x.href),
    broken:all("img").filter(x=>x.complete&&!x.naturalWidth).map(x=>x.src),
    schemas:all('script[type="application/ld+json"]').map(x=>JSON.parse(x.textContent)).length,
    font:getComputedStyle(document.querySelector("h1")).fontFamily};
  });
  if(data.width>width+1||data.h!==1||!data.desc||!data.title||!data.schemas||data.broken.length||!data.canonical||new URL(data.canonical).pathname!==route)issues.add(JSON.stringify([width,route,data.width,data.h,data.broken,data.canonical,!!data.desc]));
  if(width===1440){
    titles.add(data.title);ids.set(route,new Set(data.ids));
    for(const h of data.hrefs){const u=new URL(h);if([origin,"https://voltava.in"].includes(u.origin))links.add(u.pathname+u.hash);else external.add(u.protocol==="mailto:"?u.pathname:u.origin)}
  }
  if(screen&&["/","/blog/voltava-cloud-vision","/products","/scooters/city","/contact","/about","/careers"].includes(route)){
   await p.waitForTimeout(400);
   await p.screenshot({path:path.join(screen,(route.slice(1).replaceAll("/","-")||"home")+"-"+width+".png")});
  }
  await p.close();
 }
 for(let i=0;i<routes.length;i+=4)await Promise.all(routes.slice(i,i+4).map(inspect));
 console.log(width,routes.length,"routes checked");
 const p=await c.newPage();p.setDefaultTimeout(10000);
 for(const [topic,label] of Object.entries({oem:"OEM integration and export",dealer:"Dealer enquiry",bess:"BESS project",careers:"Careers",partnership:"Partnership"})){
  await p.goto(origin+"/contact?interest="+topic);
  await p.waitForFunction(v=>document.querySelector("select[name=interest]")?.value===v,label);
  const submit=p.locator("form button[type=submit]");
  await submit.click();
  assert.ok(await p.locator('[aria-invalid=true]').count()>=3);
  for(const [name,value] of Object.entries({name:"QA Example",email:"qa@example.invalid",message:"Synthetic check & example",phone:"123"}))await p.locator('[name='+name+']').fill(value);
  await submit.click();assert.equal(await p.locator('[name=phone]').getAttribute('aria-invalid'),'true');
  await p.locator('[name=phone]').fill('');await submit.click();
  const draft=new URL(await p.locator('form a[href^="mailto:"][href*="subject="]').getAttribute('href'));
  assert.equal(draft.protocol,'mailto:');assert.equal(draft.pathname,'gaurav@voltava.in');assert.equal(draft.searchParams.get('subject'),label);
  assert.match(draft.searchParams.get("body"),/Synthetic check & example/);
 }
 console.log(width,"5 synthetic draft and validation checks passed");
 await p.goto(origin+"/blog");await p.getByRole("button",{name:"Next article"}).click();
 await p.waitForFunction(()=>document.querySelector("h1").innerText.toLowerCase().includes("scooty"));
 await c.close();
}
for(const h of links){const [r,id]=h.split('#');if(!ids.has(r)&&!fs.existsSync('out'+r))issues.add("missing "+h);else if(id&&!ids.get(r)?.has(id))issues.add("fragment "+h)}
console.log("Distinct titles",titles.size,"internal targets",links.size,"external origins",Array.from(external));
console.log("Issues",Array.from(issues));assert.equal(titles.size,routes.length);assert.equal(issues.size,0);
} finally {await browser.close()}
