// 檢查單一 HTML 攻略：每一頁在四種尺寸有沒有超出、被切、缺圖、斷連結，並試複製、打勾、搜尋。
// 用法：node guides/check.cjs public/grok-bot/index.html
const {chromium,devices}=require('playwright');const f='file://'+encodeURI(require('path').resolve(process.argv[2]));
(async()=>{const b=await chromium.launch();let bad=[],n=0,links=0;
const sizes=[['手機直式',{...devices['iPhone 13']}],['小手機',{viewport:{width:360,height:640}}],['平板',{viewport:{width:820,height:1100}}],['電腦',{viewport:{width:1366,height:768}}]];
await Promise.all(sizes.map(async([nm,o])=>{const {defaultBrowserType,...opt}=o;const c=await b.newContext({...opt,offline:true});const p=await c.newPage();
p.on('pageerror',e=>bad.push(nm+' JS '+e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))bad.push(nm+' 外部請求 '+r.url())});
await p.goto(f);await p.waitForTimeout(300);const ids=await p.$$eval('.page',x=>x.map(y=>y.id.slice(2)));
for(const id of ids){await p.evaluate(i=>location.hash='#/'+i,id);await p.waitForTimeout(120);n++;
const r=await p.evaluate(async()=>{const pg=document.querySelector('.page:not([hidden])'),W=document.documentElement.clientWidth,o=[];
if(document.documentElement.scrollWidth>W)o.push('橫向超出 '+document.documentElement.scrollWidth);
document.querySelectorAll('details').forEach(d=>d.open=true);
for(const e of pg.querySelectorAll('*')){const q=e.getBoundingClientRect();if(q.width&&(q.right>W+1||q.left<-1)){o.push('超出 '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,30));if(o.length>4)break}
if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).overflowX!='visible')o.push('被切 '+e.className+' '+e.textContent.slice(0,30))}
await Promise.all([...pg.querySelectorAll('img')].map(i=>i.decode().catch(()=>o.push('圖沒載入 '+(i.dataset.art||i.alt)))));
const small=[...pg.querySelectorAll('button,select,input:not([type=checkbox]),.go,.done')].filter(e=>{const q=e.getBoundingClientRect();return q.height&&q.height<40});if(small.length)o.push('太矮的按鈕 '+small.length);
const t=pg.innerText;const m=t.match(/\*\*|undefined|\[object|\]\(|＿{2,}\S*null/);if(m)o.push('殘留 '+m[0]+' '+t.slice(Math.max(0,m.index-20),m.index+20));
return {id:pg.id,o}});
if(r.id!=='p-'+id)bad.push(nm+' 開錯頁 '+id);r.o.forEach(x=>bad.push(`${nm} ${id} ${x}`))}
if(nm==='電腦'){const L=await p.$$eval('a[href^="#"]',x=>[...new Set(x.map(a=>a.getAttribute('href')))]);links=L.length;
const miss=await p.evaluate(L=>L.filter(h=>{const m=h.match(/^#\/([^/]*)\/?(.*)$/);if(!m)return h!=='#main';const id=m[1]||'home';return !document.getElementById('p-'+id)||(m[2]&&!document.getElementById(id+'-'+m[2]))}),L);miss.forEach(x=>bad.push('斷掉的連結 '+x));
const dup=await p.evaluate(()=>{const s=[...document.querySelectorAll('[id]')].map(e=>e.id);return s.filter((x,i)=>s.indexOf(x)!==i)});dup.forEach(x=>bad.push('重複 id '+x))}
await c.close()}));
// 複製和勾選
const c=await b.newContext({permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();await p.goto(f);
const has=await p.evaluate(()=>{const x=document.querySelector('.step .cp, .cp');if(!x)return null;location.hash='#/'+x.closest('.page').id.slice(2);return 1});await p.waitForTimeout(200);
if(has){const x=p.locator('.page:not([hidden]) .cp').first();const want=await p.locator('.page:not([hidden]) .codebox pre').first().textContent();await x.click();await p.waitForTimeout(150);const got=await p.evaluate(()=>navigator.clipboard.readText());console.log('複製',got===want)}
if(await p.locator('[data-step]').count()){await p.evaluate(()=>location.hash='#/1');await p.waitForTimeout(150);await p.locator('.page:not([hidden]) [data-step]').first().check();await p.reload();await p.waitForTimeout(200);console.log('勾選有記住',await p.locator('.page:not([hidden]) [data-step]').first().isChecked())}
if(await p.locator('[data-filters]').count()){await p.evaluate(()=>location.hash='#/find');await p.waitForTimeout(150);await p.fill('[data-filters] input','文獻');console.log('搜尋「文獻」',await p.locator('[data-count]').textContent());await p.fill('[data-filters] input','zzzz');console.log('沒結果提示',await p.locator('[data-none]').isVisible())}
console.log('看了',n,'頁次；站內連結',links,'；問題',bad.length);bad.slice(0,40).forEach(x=>console.log(' -',x));await b.close();process.exit(bad.length?1:0)})()
