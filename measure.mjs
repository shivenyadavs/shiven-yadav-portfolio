import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome'})
await Promise.all(['https://aqi-check-using-genai.vercel.app','https://app-compiler-ai-frontend.vercel.app'].map(async (url,i)=>{
let p=await browser.newPage({viewport:{width:1360,height:940}});p.setDefaultTimeout(35000)
try{await p.goto(url)
let times=[]
for(let j=0;j<5;j++){
if(j)await p.reload()
let go=p.getByText(/Which city has/).first()
if(i){await p.getByText('CRM System').first().click();go=p.getByText('Compile App Config').first()}
await go.waitFor()
let start=Date.now();await go.click()
if(i)await p.getByText('Compiled Successfully').first().waitFor()
else {await p.getByText('Processing Analysis').first().waitFor();await p.getByText('Processing Analysis').first().waitFor({state:'hidden'})}
times.push(Date.now()-start)
console.log(i,times,(await p.locator('body').innerText()).slice(-200))
if(!j)await p.screenshot({path:'public/'+(i?'compiler':'air')+'.jpg',quality:92})
}}catch(e){console.log(e.message.slice(0,120))}}))
await browser.close()
