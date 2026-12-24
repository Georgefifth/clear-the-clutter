const { chromium } = require('../../../scripts/browser/node_modules/playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({args:['--no-sandbox']});
 try {
 for(const [width,height] of [[1366,625],[390,760],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height}});
  const go=()=>page.goto('https://clear-the-clutter-ten.vercel.app');
  const shot=name=>page.screenshot({path:`${__dirname}/${width}-${name}.png`});
  await go(); await page.evaluate(()=>document.fonts.ready);
  const toggle=page.locator('#toggle'), wide=page.locator('[data-gap=wide]'), status=page.getByRole('status');
  const bounds=()=>page.locator('#fixation,#left,#target,#right').evaluateAll(ns=>ns.map(n=>{const b=n.getBoundingClientRect(),s=getComputedStyle(n);return [b.x,b.y,b.width,b.height,s.color,s.font]}));
  const alone=async()=>assert.equal(await toggle.innerText().then(s=>s.includes('Show neighbors')),true);
  const crowded=async()=>assert.equal(await toggle.innerText().then(s=>s.includes('Hide neighbors')),true);
  const initial=await bounds();
  assert(initial.every(([x,y,w,h])=>x>=0&&y>=0&&x+w<=width&&y+h<=height));
  assert((await toggle.boundingBox()).y+(await toggle.boundingBox()).height<=height);
  await shot('start');
  const start=Date.now();
  await toggle.click(); await alone(); assert(Date.now()-start<10000);
  assert.match(await status.innerText(),/same|stayed|only|middle/i);
  await shot('alone');
  if(width===1366) await page.waitForTimeout(10050);
  await alone(); assert.deepEqual((await bounds())[2],initial[2]); assert(await wide.isDisabled());
  await go(); await page.keyboard.press('Space'); await alone(); await page.keyboard.press('Space'); await crowded(); assert.equal(await page.evaluate(()=>scrollY),0);
  await wide.click(); const spread=await bounds();
  assert.deepEqual(spread[0],initial[0]); assert.deepEqual(spread[2],initial[2]);
  assert(spread[1][0]<initial[1][0]&&spread[3][0]>initial[3][0]&&spread[1][0]>=0&&spread[3][0]+spread[3][2]<=width);
  await shot('wide');
  await toggle.focus(); await page.keyboard.press('Space'); await alone(); await page.keyboard.press('Space'); await crowded();
  assert.deepEqual(await bounds(),spread);
  await page.locator('#science').click(); await shot('science'); await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'science'); assert.deepEqual(await bounds(),spread);
  await page.locator('#reset').click(); assert.deepEqual(await bounds(),initial); await crowded();
  await page.locator('body').click({position:{x:1,y:1}});
  await page.keyboard.down('Space'); await page.keyboard.down('Space'); await page.keyboard.down('Space'); await page.keyboard.up('Space'); await alone();
  await page.reload(); await crowded();
  console.log(JSON.stringify({width,height,checks:'pass',initial,spread,heldTenSeconds:width===1366}));
  await page.close();
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
