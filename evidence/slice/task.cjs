const { chromium } = require('../../scripts/browser/node_modules/playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const [url, output] = process.argv.slice(2)
fs.mkdirSync(output, {recursive:true})

async function inspect(browser,width,height) {
  const page = await browser.newPage({viewport:{width,height}})
  await page.goto(url)
  await page.evaluate(()=>document.fonts.ready)
  const shot = state => page.screenshot({path:output+'/'+width+'-'+state+'.png'})
  const toggle = page.getByRole('button',{name:/hide neighbors|show neighbors/i})
  const visible = await toggle.boundingBox()
  assert(visible && visible.y+visible.height<=height)
  await shot('first')
  const start = Date.now()
  await page.keyboard.press('Space')
  await page.getByRole('button',{name:/show neighbors/i}).waitFor({timeout:3000})
  const elapsedMs = Date.now()-start
  await shot('alone')
  await page.keyboard.press('Space')
  await page.getByText('Wide',{exact:true}).click({timeout:3000})
  await shot('wide')
  const before = await page.locator('[aria-pressed=true]').allTextContents()
  await toggle.click()
  await toggle.click()
  assert.deepEqual(await page.locator('[aria-pressed=true]').allTextContents(),before)
  await shot('restored')
  await page.getByRole('button',{name:/reset/i}).click({timeout:3000})
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  console.log({width,height,elapsedMs,steps:'Space, Space, Wide, hide, restore, reset',result:'wide text preserved and no overflow'})
  await page.close()
}
;(async()=>{
  const browser = await chromium.launch({args:['--no-sandbox']})
  try {
    for(const size of [[1280,720],[390,760],[1366,625],[1920,1080]]) await inspect(browser,...size)
  } finally {
    await browser.close()
  }
})().catch(error=>{console.error(error);process.exitCode=1})
