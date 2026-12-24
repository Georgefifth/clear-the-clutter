const {chromium} = require('../../scripts/browser/node_modules/playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({args:['--no-sandbox']});
  const page = await browser.newPage();
  for (const [width,height] of [[390,760],[1366,625],[1920,1080]]) {
    await page.setViewportSize({width,height});
    await page.setContent(`<style>
      main{position:relative;height:40vh;font: bold 5vw Arial}
      span{position:absolute;top:50%;transform:translate(-50%,-50%)}
      .alone i{visibility:hidden}
    </style><main><span style="left:15%">+</span><span style="left:64%"><i>H</i></span><span style="left:70%">R</span><span style="left:76%"><i>K</i></span></main>
    <button onclick="document.querySelector('main').classList.toggle('alone')">Toggle neighbors</button>`);
    const bounds = () => page.locator('span').evaluateAll(nodes => nodes.map(n=>n.getBoundingClientRect().toJSON()));
    const before = await bounds();
    assert(before.every((b,i)=>b.left>0 && b.right<width && (!i || before[i-1].right<b.left)));
    const start = Date.now();
    await page.click('button');
    assert.equal(await page.locator('i:visible').count(),0);
    assert.deepEqual(await bounds(),before);
    const elapsed = Date.now()-start;
    await page.keyboard.press('Space');
    assert.equal(await page.locator('i:visible').count(),2);
    assert.deepEqual(await bounds(),before);
    console.log({width,height,elapsedMs:elapsed,targetX:before[2].x,drift:0});
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
