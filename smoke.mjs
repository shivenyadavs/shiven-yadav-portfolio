import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
for (const width of [1440,390,320]){
const p=await browser.newPage({viewport:{width,height:900}})
p.setDefaultTimeout(3500)
p.on('pageerror',console.error)
await p.goto(pathToFileURL('dist/index.html').href)
await p.waitForSelector('h1')
console.log(width,await p.evaluate(()=>document.body.scrollWidth))
await p.getByText('budget',{exact:true}).click()
await p.locator('.result').getByText(/JWT/).waitFor()
await p.locator('.pick').nth(1).click()
await p.locator('article').getByText(/FAISS/).first().waitFor()
await p.getByText(/Play Rooftop/).click()
await p.frameLocator('iframe').locator('button').click()
await p.keyboard.press('Escape')
console.log('passed')
}}finally{await browser.close()}
