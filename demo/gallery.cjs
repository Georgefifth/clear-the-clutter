const { chromium } = require('playwright')
const { live_url } = require('../project/config.json')

;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage({viewport:{width:1200,height:800}})
  await page.goto(live_url)
  await page.evaluate(()=>document.fonts.ready)
  const save = name => page.screenshot({path:'submission/assets/'+name+'.png'})
  await save('gallery-01')
  await page.click('#toggle')
  await save('gallery-02')
  await page.click('#toggle')
  await page.getByText('Wide',{exact:true}).click()
  await save('gallery-03')
  await page.click('#science')
  await save('gallery-04')
  await page.keyboard.press('Escape')
  await page.click('#reset')
  await page.evaluate(()=>{
    document.querySelector('header').remove()
    document.querySelector('.controls').remove()
    document.querySelector('h1').textContent='Clear the Clutter'
    document.querySelector('[role=status]').textContent='A classroom demonstration of visual crowding'
    const css=document.createElement('style')
    css.textContent=`
      body { background:var(--bg-surface); }
      main { padding: 112px 0 0; }
      h1 { font-size: 116px; font-weight:800; letter-spacing:-.06em; }
      main p { font-size: 38px; margin: 18px 0 80px; color:var(--text-primary); }
      .field { background:var(--bg-canvas); height:300px; border-radius:48px; }
      .field span { font-size:132px; }
      #fixation { font-size:108px; }
      .field { --gap:11%; }
    `
    document.head.append(css)
  })
  await page.evaluate(()=>document.fonts.ready)
  await save('thumbnail')
  await browser.close()
})().catch(error=>{console.error(error);process.exit(1)})
