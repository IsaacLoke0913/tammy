'use strict'
const $ = id => document.getElementById(id)
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const picture = 'sora.png'
const dateLabel = (date,options={month:'short',day:'numeric'})=>new Date(date).toLocaleString('en-US',options)
const dayStart = (offset=0) => {const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+offset);return +d}
const sum = (a,get=x=>x) => a.reduce((s,x)=>s+get(x),0)
const money = (cents,rounded=false) => new Intl.NumberFormat('en-US',{style:'currency',currency:db.currency,maximumFractionDigits:rounded?0:2,minimumFractionDigits:rounded?0:2}).format(cents/100)
const units = o=>sum(o.items,i=>i.qty)
const amount = o=>sum(o.items,i=>i.price*i.qty)
const live = o=>o.status!=='Canceled'
const stockOf = p=>sum(Object.values(p.stock))
const product = id=>db.products.find(p=>p.id===id)
const key = (c,s)=>c+':'+s
const uid = ()=>Math.random().toString(36).slice(2,11)
const tones=[
 ['Sky Blue','#9acff5','none'],['Sage','#9fcbac','hue-rotate(-75deg) saturate(.45)'],
 ['Lilac','#c5acef','hue-rotate(58deg) saturate(.72)'],['Rose','#f1b5c5','hue-rotate(140deg) saturate(.68)'],
 ['Graphite','#485466','grayscale(1) brightness(.44)']]
const stages=['Pending','Packed','Shipped','Delivered','Canceled']
const currencies=['USD','GBP','EUR','CAD','AUD','INR','MYR','SGD','PHP','HKD','NZD','AED','ZAR','THB']
function seed(){
 const sizes=['500 ml','750 ml','1 L'].map((name,i)=>({name,id:'s'+i,price:[2800,3400,4000][i]}))
 const colors=tones.map(([name],i)=>({id:'c'+i,name,tone:i}))
 const stock={}
 colors.forEach((c,j)=>sizes.forEach((s,i)=>stock[key(c.id,s.id)]=[24,35,18,17,24,15,7,16,10,6,4,5,10,12,8][j*3+i]))
 const p={id:'everyday',name:'The Everyday Bottle',tag:'Insulated water bottle',status:'Active',image:'',colors,sizes,stock,
  description:'Cold water for the trail, hot coffee for the commute. A double-wall stainless steel bottle with an easy-carry loop and a leakproof lid.',
  details:'Double-wall stainless steel body with a matte finish, a ribbed screw cap and a built-in carry loop.',
  care:'Wash the bottle and cap separately with warm water and mild soap. Rinse well and air-dry with the cap off.'}
 const names=['Mia Chen','James Wilson','Emma Davis','Noah Carter','Amelia Tan','Aria Patel','Evan Moore','Jack Lee','Leo Martin','Olivia Brown','Elliot Park','Maya Singh','Sofia Diaz','Eva Stone','Alex Kim','Amir Khan','Ava Hill','Chloe Ng','Ryan Jones','Amy Lin','Zoe Taylor','Nina Brooks','Sam Nguyen','Dylan Cruz','Finn Walker','Will Wood','Ella Young','Lily Wang','Ben Ortiz','Iris Choi','Riley Hall']
 const orders=[]
 let n=0,r=15
 function random(max){r=(r*48271)%2147483647;return Math.floor(max*r/2147483647)}
 for(let day=59;day>=0;day--){
  const count=[18,13,16,8,11,5,7,9,10,6,8,9,7,5][day]||3+random(10)
  for(let i=0;i<count;i++){
   let c=colors[[0,0,0,0,1,1,1,4,4,2,2,3][random(12)]],s=sizes[[0,1,1,1,2][random(5)]]
   let date=dayStart(-day)+Math.floor((i+1)/(count+1)*((day?dayStart(1-day):Date.now())-dayStart(-day)))
   let status=day===0?(i>=count-4?'Pending':i>=count-7?'Packed':'Shipped'):day<3?'Shipped':'Delivered'
   let customer=names[names.length-1-((n*13+Math.floor(n/10))%names.length)]
   orders.unshift({id:1001+n++,customer,date,status,source:'Example',items:[{pid:p.id,name:p.name,cid:c.id,color:c.name,sid:s.id,size:s.name,qty:random(10)>6?2:1,price:s.price}]})
  }
 }
 return {brand:'Sora',currency:'USD',story:'Sora started with a simple idea. A reusable bottle should feel as natural to take along as your keys. The loop slips over a finger, the cap twists shut, and the colors come from the sky at different times of day.',shipping:'Shipping destinations, rates and return terms will be available when the store opens.', threshold:5,products:[p],orders,next:1001+n}
}
const snapshot=JSON.parse($('snapshot').textContent)
const storeKey='sora-seller-v3-'+(snapshot?.id||'demo')
let db,stored,saveTimer
function loadData(){
 try{stored=localStorage.getItem(storeKey);db=stored&&JSON.parse(stored)}catch{}
 if(!db)db=snapshot?.db||seed()
 if(!stored){try{localStorage.setItem(storeKey,JSON.stringify(db));stored=JSON.stringify(db)}catch{toast('Browser storage is unavailable. Download a copy to keep your edits.')}}
}
function save(next,message){
 try{
  if(stored && localStorage.getItem(storeKey)!==stored){toast('A different tab changed the store. Reload this page before saving.');return false}
  const data=JSON.stringify(next)
  localStorage.setItem(storeKey,data);stored=data
 }catch{toast('Could not save. Allow browser storage or use a smaller photo.');return false}
 db=next
 if($('modal').open)$('modal').close()
 draw()
 if(message)toast(message)
 return true
}
function toast(message){
 clearTimeout(saveTimer);$('toast').textContent=message;$('toast').classList.add('on')
 saveTimer=setTimeout(()=>$('toast').classList.remove('on'),4200)
}
function lineItem(p,c,s,qty){
 return {pid:p.id,name:p.name,cid:c.id,color:c.name,sid:s.id,size:s.name,price:s.price,qty}
}
function placeOrder(customer,items,source){
 if(!customer.trim()||!items.length){toast('Enter a customer and select a bottle.');return false}
 const next=structuredClone(db)
 for(const it of items){
  const p=next.products.find(x=>x.id===it.pid),k=key(it.cid,it.sid)
  if(p?.status!=='Active'||!Number.isInteger(it.qty)||it.qty<1||!(p.stock[k]>=it.qty)){toast('There isn’t enough stock for this order.');return false}
  p.stock[k]-=it.qty
 }
 next.orders.unshift({id:next.next++,customer:customer.trim(),date:Date.now(),status:'Pending',items,source})
 return save(next,'Sample order #'+(next.next-1)+' added to Orders')
}
function changeStatus(id,status){
 const next=structuredClone(db),o=next.orders.find(x=>x.id===id)
 if(!o||!live(o)||!stages.includes(status))return
 if(status==='Canceled'){
  if(!confirm('Cancel order #'+id+'? Matching bottle variants will be returned to inventory.'))return
  for(const it of o.items){
   const p=next.products.find(x=>x.id===it.pid),k=key(it.cid,it.sid)
   if(p&&Object.hasOwn(p.stock,k))p.stock[k]+=it.qty
  }
 }
 o.status=status
 save(next,'Order #'+id+' updated')
}
async function downloadCopy(){
 try{
  const doc=document.documentElement.cloneNode(true)
  for(const el of doc.querySelectorAll("iframe,script,link")){
   if(el.matches("script")&&!(el.id==="snapshot"||["data.js","seller.js","shop.js"].includes(el.getAttribute("src"))||el.textContent.trim()==="startup()")) el.remove()
   if(el.matches("link")&&!["seller.css","store.css"].includes(el.getAttribute("href")))el.remove()
   if(el.matches("iframe"))el.remove()
  }
  for(const id of ['app','modal','toast'])doc.querySelector('#'+id).replaceChildren()
  doc.querySelector('#modal').removeAttribute('open')
  doc.querySelector('#toast').className=''
  doc.querySelector('#snapshot').textContent=JSON.stringify({id:uid(),db}).replaceAll('<','\\u003c')
  for(const link of doc.querySelectorAll('link[rel="stylesheet"]')){
   const style=document.createElement('style')
   style.textContent=await (await fetch(link.href)).text()
   link.replaceWith(style)
  }
  for(const script of doc.querySelectorAll('script[src]')){
   let code=await (await fetch(script.src)).text()
   if(script.getAttribute('src')==='data.js'){
    const blob=await (await fetch(picture)).blob()
    const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)})
    code=code.replace("const picture = 'sora.png'","const picture = '"+url+"'")
   }
   script.removeAttribute('src');script.textContent=code
  }
  const blob=new Blob(['<!doctype html>\n',doc.outerHTML],{type:'text/html'}),link=document.createElement('a')
  link.href=URL.createObjectURL(blob);link.download='Seller-dashboard.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)
 }catch{toast('Download failed. Try the hosted page or the standalone HTML file.')}
}


