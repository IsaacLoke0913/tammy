'use strict'
const paths={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 order:'M4 7h16l1 14H3L4 7z M8 9V6a4 4 0 0 1 8 0v3',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M8.5 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M16 4a3.5 3.5 0 0 1 0 7 M17 14a6 6 0 0 1 5 6v1',
 eye:'M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12 M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
 settings:'M10 2h4l.8 2.4 2.1.9 2.3-1.1 2.3 3.6-1.9 2 .2 3.3 1.7 2.1-2.3 4-2.8-.8-1.8.8L14 22h-4l-.7-2.7-2.1-.9-2.4.8-2.3-4 1.8-2.1V10L2.5 8l2.3-3.8 2.4 1.1 2-.9z M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7',
 plus:'M12 5v14 M5 12h14',down:'M6 9l6 6 6-6',calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2z M7 3v4 M17 3v4 M3 10h18',
 dollar:'M12 2v20 M17 7c-1-4-11-4-11 1 0 5 12 2 12 8 0 5-11 5-12 1',
 bottle:'M9 2h6v4H9z M10 6v2q-4 2-4 5v7q0 2 2 2h8q2 0 2-2v-7q0-3-4-5V6 M6 13h12 M6 18h12',
 card:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2z M2 9h20 M6 15h4',
 up:'M2 17l7-7 4 4 8-9 M15 5h6v6',drop:'M2 7l7 7 4-4 8 9 M15 19h6v-6',
 close:'M6 6l12 12 M6 18L18 6',menu:'M3 5h18 M3 12h18 M3 19h18',
 save:'M12 3v12 M7 10l5 5 5-5 M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 search:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6',
 edit:'M15 5l4 4 M4 16L17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1z',
 store:'M4 11v10h16V11M2 8l2-5h16l2 5q0 6-5 3-3 3-5 0-2 3-5 0-5 3-5-3zM9 21v-6h6v6',
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3',
 zoom:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6 M7 10h6 M10 7v6',
 truck:'M2 17V5h12v12H8 M14 9h4l4 5v3h-2 M2 17h2 M14 17h2 M6 15a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M18 15a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 water:'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2zM9 15q0 3 3 3'
}
const icon=n=>`<svg class="icon ${n==='down'?'down':''}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[n]}"/></svg>`
const brand=()=>`<a class="wordmark" href="#overview"><svg viewBox="0 0 34 36" class="mark" aria-hidden="true"><path fill="currentColor" d="M17 0C13 5 2 16 2 22c0 8 7 14 15 14s15-6 15-14C32 15 21 4 17 0Z"/><path fill="none" stroke="white" stroke-linecap="round" stroke-width="2.8" d="M8 22c6-6 11 4 18-2 M10 27c6-4 8 3 14-1"/></svg><span>${esc(db.brand.toLowerCase())}</span></a>`
const btn=(label,fn,ic='',style='')=>`<button class="btn ${style}" type="button" onclick="${fn}">${ic?icon(ic):''}${label}</button>`
const link=(label,route,ic='',style='')=>`<a class="btn ${style}" href="#${route}">${ic?icon(ic):''}${label}</a>`
const textLink=(label,route)=>`<a class="textBtn" href="#${route}">${label}</a>`
const options=(list,val)=>list.map(x=>`<option value="${esc(x)}" ${x===val?'selected':''}>${esc(x)}</option>`).join('')
const chip=s=>`<span class="chip ${s.split(' ')[0]}">${esc(s)}</span>`
const empty=text=>`<div class="empty">${text}</div>`
const pill=()=>`<span class="sample">${db.orders.some(o=>o.source==='Example')?'Sample data':'Demo store'}</span>`
const mini=(p,c)=>`<span class="mini ${p?.image?'custom':''}" aria-hidden="true" style="--tint:${tones[c?.tone||0][1]}36;--pic:url('${p?.image||picture}');--tone:${tones[c?.tone||0][2]}"></span>`
function modal(title,content){
 const dlg=$('modal')
 dlg.innerHTML=`<div class="cardHead"><h2 id="modal-title">${esc(title)}</h2><button type="button" aria-label="Close" class="round" onclick="$('modal').close()">${icon('close')}</button></div><div class="pad stack">${content}</div>`
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function title(name,actions='',badge=false){
 return `<div class="head"><div class="flex"><h1>${name}</h1>${badge?pill():''}</div><div class="actions">${actions}</div></div>`
}
const addLink=()=>link('Add product','new','plus','blue')
const menu=[['overview','Overview','home'],['orders','Orders','order'],['products','Products','box'],['inventory','Inventory','layers'],['customers','Customers','people'],['preview','Preview store','eye'],['settings','Settings','settings']]
let route='',arg='',period=7,page=1,query='',filter='All',draft=null
function navigate(){
 if($('modal').open)$('modal').close()
 ;[route,arg]=location.hash.slice(1).split('/')
 if(!menu.some(([r])=>r===route)&&!['new','edit'].includes(route))route='overview'
 page=1;query='';filter='All';draft=null
 document.body.classList.remove('open')
 if(route==='preview')initPreview(arg)
 draw()
 window.scrollTo(0,0)
}
function startup(){
 loadData()
 window.addEventListener('hashchange',navigate)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')})
 window.addEventListener('storage',e=>{if(e.key===storeKey&&e.newValue!==stored){if(!draft&&!$('modal').open){loadData();navigate()}else toast('Store changed in another tab. Reload to see changes.')}})
 navigate()
}
function draw(){
 document.title=db.brand+' · '+(route==='preview'?'Store preview':'Seller dashboard')
 if(route==='preview'){showPreview();return}
 const pending=db.orders.filter(o=>o.status==='Pending').length
 const active=['new','edit'].includes(route)?'products':route
 const nav=menu.map(([r,label,ic],i)=>`${i===5?'<div class="divider"></div><div class="groupLabel">Store</div>':''}<a href="#${r}" onclick="document.body.classList.remove('open')" ${active===r?'class="current" aria-current="page"':''}>${icon(ic)}${label}${r==='orders'&&pending?`<span class="num" title="Pending orders">${pending}</span>`:''}</a>`).join('')
 const content=({overview,orders,products,inventory,customers,settings,new:editor,edit:editor})[route]()
 $('app').innerHTML=`<div class="mobile"><button class="round" aria-label="Open navigation" onclick="document.body.classList.add('open')">${icon('menu')}</button>${brand()}${link('Preview','preview','eye')}</div>
 <button aria-label="Close navigation" class="scrim" onclick="document.body.classList.remove('open')"></button>
 <aside class="side">${brand()}<div class="groupLabel">Manage</div>${nav}
 <button class="navBtn" onclick="copyDialog()">${icon('save')}Save a copy</button>
 <div style="min-height:38px"></div>
 <button class="owner" onclick="location.hash='settings'"><span class="avatar">${esc(db.brand.charAt(0).toUpperCase())}</span><span><b>Store owner</b><small>Seller account</small></span></button></aside>
 <main class="main">${content}<div class="bottomNote">${icon('lock')}Private sample store · Changes save in this browser</div></main>`
}
function copyDialog(){
 modal('Save a copy',`<p>This downloads your dashboard, product photos, settings and sample orders as one HTML file. Open it in a browser to keep editing.</p><p class="sub">The copy is separate from this store. Keep it private because it includes the seller dashboard.</p>${btn('Download HTML','downloadCopy()','save','blue')}`)
}
function curve(v,w,h,max){
 const pts=v.map((n,i)=>[i*w/(v.length-1),h-(n/max)*h])
 return pts.reduce((str,[x,y],i)=>{
  if(!i)return `M0 ${y}`
  const [px,py]=pts[i-1],dx=(x-px)*.42
  const slope=i=>i>0&&i<pts.length-1&&(pts[i][1]-pts[i-1][1])*(pts[i+1][1]-pts[i][1])>0?(pts[i+1][1]-pts[i-1][1])*.19:0
  return str+` C${px+dx} ${py+slope(i-1)} ${x-dx} ${y-slope(i)} ${x} ${y}`
 },'')
}
function area(v,max,id,color,w,h,stroke){
 const d=curve(v,w,h,max)
 return `<defs><linearGradient id="fill${id}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity=".19"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/></linearGradient></defs><path d="${d} V${h}H0Z" fill="url(#fill${id})"/><path d="${d}" stroke="${color}" stroke-width="${stroke}" vector-effect="non-scaling-stroke" stroke-linecap="round" fill="none"/>`
}
function metric(label,ic,color,bg,val,prev,series,id,format){
 const change=prev?(val-prev)/prev:0
 const trend=prev===0&&val?'New':Math.abs(change*100).toFixed(1)+'%'
 const min=Math.min(...series)*.84,vals=series.map(v=>v-min)
 return `<section class="box metric" style="--wash:${bg};--lineColor:${color}"><div class="metricLabel"><span class="badgeIcon">${icon(ic)}</span>${label}</div>
 <strong class="value">${format(val)}</strong><span class="trend ${change<0?'negative':''}" aria-label="${change<0?'Down':'Up'} ${trend} versus prior ${period} days" title="Previous ${period} days · ${format(prev)}">${icon(change<0?'drop':'up')}${trend}</span>
 <svg class="spark" aria-hidden="true" viewBox="0 -3 100 48" preserveAspectRatio="none">${area(vals,Math.max(1,...vals),id,color,100,42,2)}</svg></section>`
}
let chartState
function chart(v,previous){
 const maxVal=Math.max(...v,...previous)/100
 const base=Math.pow(10,Math.floor(Math.log10(Math.max(1,maxVal/4))))
 const step=([1,1.5,2,2.5,3,4,5,6,8,10].find(n=>n*base*4>=maxVal)||10)*base
 const max=4*step*100
 chartState={v,previous,max}
 const ticks=Array.from({length:5},(_,i)=>`<div class="gridline" style="top:${i*25}%"><span>${new Intl.NumberFormat('en-US',{style:'currency',currency:db.currency,notation:'compact',maximumFractionDigits:1,minimumFractionDigits:0}).format((4-i)*step)}</span></div>`).join('')
 const xLabels=v.map((_,i)=>{const stride=period===7?(innerWidth<505||(innerWidth>810&&innerWidth<1170)?2:1):Math.ceil((period-1)/(innerWidth<505?3:6))
 if(i!==period-1&&(i%stride||period-1-i<stride*.66))return ''
 return `<span class="tick ${!i?'first':i===period-1?'last':''}" style="left:${i*100/(period-1)}%">${dateLabel(dayStart(i-period+1))}</span>`}).join('')
 return `<section class="box graph"><div class="cardHead"><h2>Sales overview</h2><div class="legend"><span><i></i>Last ${period} days</span><span><i></i>Previous ${period} days</span></div></div>
 <div class="plotContainer"><div class="plot">${ticks}${xLabels}<svg viewBox="0 0 600 210" preserveAspectRatio="none" role="img" aria-label="Daily sales for the last ${period} days. ${v.map((n,i)=>dateLabel(dayStart(i-period+1))+' '+money(n)).join(', ')}">
 ${area(v,max,'chart','#2463ed',600,210,3)}
 <path d="${curve(previous,600,210,max)}" stroke="#adc6fa" stroke-width="2" stroke-dasharray="5 6" vector-effect="non-scaling-stroke" stroke-linecap="round" fill="none"/></svg>
 <div class="probe" onpointermove="inspectChart(event)" onpointerdown="inspectChart(event)" onpointerleave="$('guide').style.display='none'"></div><div class="guide" id="guide"></div></div></div></section>`
}
function inspectChart(e){
 const {v,previous,max}=chartState,rect=e.currentTarget.getBoundingClientRect()
 const i=Math.max(0,Math.min(v.length-1,Math.round((e.clientX-rect.left)/rect.width*(v.length-1))))
 const g=$('guide')
 g.style.cssText=`display:block;left:${i*100/(v.length-1)}%;--pos:${100-100*v[i]/max}%`
 g.innerHTML=`<div class="hint ${i>=(v.length-1)/2?'flip':''}">${dateLabel(dayStart(i-period+1))} · <b>${money(v[i])}</b><br>${dateLabel(dayStart(i-period*2+1))} · ${money(previous[i])}</div>`
}
function overview(){
 const ranges=`<label class="fieldIcon">${icon('calendar')}<select aria-label="Overview date range" onchange="period=+this.value;draw()">${[7,14,30].map(n=>`<option value="${n}" ${n===period?'selected':''}>Last ${n} days</option>`).join('')}</select>${icon('down')}</label>`
 const days=Array.from({length:period*2+1},(_,i)=>dayStart(1-period*2+i))
 const valid=db.orders.filter(live)
 const data=days.slice(0,-1).map((d,i)=>valid.filter(o=>o.date>=d&&o.date<days[i+1]))
 const current=data.slice(period).flat(),prev=data.slice(0,period).flat()
 const revenue=list=>sum(list,amount),average=list=>list.length?Math.round(revenue(list)/list.length):0
 const cards=[
 ['Total sales','dollar','#2866ee','#e9f1ff',revenue,money],
 ['Orders','order','#8653e5','#f2edff',list=>list.length,String],
 ['Bottles sold','bottle','#069875','#dff8f0',list=>sum(list,units),String],
 ['Avg. order value','card','#ed842a','#fff1de',average,money]]
 const stats=cards.map(([label,ic,color,bg,fn,format],i)=>metric(label,ic,color,bg,fn(current),fn(prev),data.slice(period).map(fn),i,format)).join('')
 const ranking=new Map()
 current.forEach(o=>o.items.forEach(it=>{
  const k=key(it.pid,it.cid)
  if(!ranking.has(k))ranking.set(k,{...it,total:0,count:0})
  const r=ranking.get(k);r.total+=it.price*it.qty;r.count+=it.qty
 }))
 const best=[...ranking.values()].sort((a,b)=>b.count-a.count).slice(0,4)
 const rows=best.map(i=>{
  const p=product(i.pid),c=p?.colors.find(c=>c.id===i.cid)
  return `<a href="#edit/${i.pid}" class="rank" title="Edit ${esc(p?.name||i.name)}"><span>${mini(p,c)}</span><span class="rankText"><b>${esc(c?.name||i.color)}</b><small>${esc(p?.name||i.name)}</small></span><span class="rankVal">${i.count} sold<small>${money(i.total,true)}</small></span></a>`
 }).join('')
 return title('Overview',ranges+addLink(),true)+`<div class="stats">${stats}</div>
 <div class="charts">${chart(data.slice(period).map(revenue),data.slice(0,period).map(revenue))}
 <section class="box"><div class="cardHead"><h2>Best sellers</h2>${textLink('View products','products')}</div><div class="ranks">${rows||empty('No bottles sold in this period.')}</div></section></div>
 <section class="box"><div class="cardHead"><h2>Recent orders</h2>${textLink('View all orders','orders')}</div>${orderTable(db.orders.slice(0,5))}</section>`
}

function table(head,rows){
 return `<div class="tableWrap"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`
}
function orderTable(list){
 if(!list.length)return empty('No orders found.')
 return table(['Order','Customer','Date','Items','Status','Total'],list.map(o=>`<tr class="clickable" onclick="openOrder(${o.id})"><td><button class="orderId">#${o.id}</button></td><td class="fitText">${esc(o.customer)}</td><td class="dim">${dateLabel(o.date,{month:'short',day:'numeric',year:'numeric'})}</td><td>${units(o)}</td><td>${chip(o.status)}</td><td><b>${money(amount(o))}</b></td></tr>`).join(''))
}
function tools(label,filters=[]){
 return `<div class="tools"><label class="searchBox">${icon('search')}<input aria-label="${label}" type="search" placeholder="${label}" value="${esc(query)}" oninput="query=this.value;refreshList(1)"></label>${filters.length?`<label class="fieldIcon"><select aria-label="Filter results" onchange="filter=this.value;refreshList(1)">${options(['All',...filters],filter)}</select>${icon('down')}</label>`:''}</div>`
}
function refreshList(n){
 page=n
 $('results').innerHTML=({orders:orderList,inventory:stockList,products:productList,customers:customerList})[route]()
}
const match=s=>s.toLowerCase().includes(query.toLowerCase().trim())
function paged(list,render){
 const end=page*12,rows=list.slice(end-12,end)
 return render(rows)+(list.length>12?`<div class="pager"><span class="sub">${end-11}–${Math.min(end,list.length)} of ${list.length}</span><button class="btn" ${page===1?'disabled':''} onclick="refreshList(page-1)">Previous</button><button class="btn" ${end>=list.length?'disabled':''} onclick="refreshList(page+1)">Next</button></div>`:'')
}
function orders(){
 return title('Orders',btn('Create order','orderForm()','plus','blue'),true)+`<section class="box">${tools('Search order or customer',stages)}<div id="results">${orderList()}</div></section>`
}
function orderList(){return paged(db.orders.filter(o=>(filter==='All'||o.status===filter)&&match('#'+o.id+' '+o.customer)),orderTable)}
function openOrder(id){
 const o=db.orders.find(x=>x.id===id)
 modal('Order #'+id,`<div class="flex between"><div class="fitText"><h3>${esc(o.customer)}</h3><p class="sub">${dateLabel(o.date,{dateStyle:'medium',timeStyle:'short'})}</p></div>${chip(o.status)}</div>
 ${o.items.map(it=>{
 const p=product(it.pid),c=p?.colors.find(c=>c.id===it.cid)
 return `<div class="flex between line"><div class="thumbRow">${mini(p,c)}<div><b>${esc(it.name)}</b><p class="sub">${esc(it.color)} · ${esc(it.size)} × ${it.qty}</p></div></div><b>${money(it.price*it.qty)}</b></div>`
 }).join('')}
 <div class="flex between line"><b>Order total</b><b>${money(amount(o))}</b></div>
 ${live(o)?`<label class="field">Fulfillment status<select class="input" id="status">${options(stages.slice(0,4),o.status)}</select></label>
 <div class="flex between">${btn('Cancel order',`changeStatus(${id},'Canceled')`,'','danger')}${btn('Save status',`changeStatus(${id},$('status').value)`,'','blue')}</div>`:''}
 <p class="sub">Sample order · No payment or shipment is processed.</p>`)
}
function variants(p){
 return p.colors.flatMap(c=>p.sizes.map(s=>({p,c,s,k:key(c.id,s.id),qty:p.stock[key(c.id,s.id)]})))
}
function orderForm(){
 const list=db.products.filter(p=>p.status==='Active').flatMap(variants).filter(x=>x.qty>0)
 if(!list.length){modal('Create order','Add stock to an active product first.'+link('View inventory','inventory'));return}
 modal('Create sample order',`<form id="orderForm" class="stack"><label class="field">Customer name<input name="customer" placeholder="Sample customer" required maxlength="65" pattern=".*\\S.*"></label><label class="field">Bottle<select class="input" name="choice">${list.map(({p,c,s,qty},i)=>`<option value="${i}">${esc(p.name)} · ${esc(c.name)} · ${esc(s.name)} (${qty} left)</option>`).join('')}</select></label><label class="field">Quantity<input type="number" name="qty" min="1" value="1" required></label><div class="flex between"><b>Total</b><b id="quote"></b></div><p class="sub">This deducts stock from your demo inventory. No payment will be taken.</p><button class="btn blue">Create order</button></form>`)
 const form=$('orderForm'),f=form.elements
 form.oninput=()=>{const {s,qty}=list[+f.choice.value];f.qty.max=qty;$('quote').textContent=money(+f.qty.value*s.price)}
 form.oninput()
 form.onsubmit=e=>{e.preventDefault();const {p,c,s}=list[+f.choice.value];page=1;query='';filter='All';placeOrder(f.customer.value,[lineItem(p,c,s,+f.qty.value)],'Manual')}
}
function customers(){return title('Customers','',true)+`<section class="box">${tools('Search customers')}<div id="results">${customerList()}</div></section>`}
function customerList(){
 const groups=new Map()
 db.orders.filter(o=>live(o)&&match(o.customer)).forEach(o=>{if(!groups.has(o.customer))groups.set(o.customer,[]);groups.get(o.customer).push(o)})
 return paged([...groups.values()],list=>!list.length?empty('No customers found.'):table(['Customer','Orders','Last order','Total spent'],list.map(arr=>{
 const o=arr[0]
 return `<tr class="clickable" onclick="customerOrders(${o.id})"><td><button class="orderId">${esc(o.customer)}</button></td><td>${arr.length}</td><td>${dateLabel(o.date)}</td><td>${money(sum(arr,amount))}</td></tr>`
 }).join('')))
}
function customerOrders(id){
 const customer=db.orders.find(o=>o.id===id).customer
 modal(customer,`<p class="sub">Sample orders under this name</p>`+db.orders.filter(o=>o.customer===customer&&live(o)).map(o=>`<button class="flex between line" onclick="openOrder(${o.id})"><b class="orderId">#${o.id}</b>${dateLabel(o.date)}${chip(o.status)}<b>${money(amount(o))}</b></button>`).join(''))
}
function products(){
 return title('Products',link('Preview store','preview','eye')+addLink())+`<section class="box">${tools('Search products',['Active','Draft'])}<div id="results">${productList()}</div></section>`
}
function productList(){
 const list=db.products.filter(p=>match(p.name+' '+p.colors.map(c=>c.name).join(' '))&&(filter==='All'||p.status===filter))
 if(!list.length)return empty('No matching products.')
 return table(['Product','Status','Stock','Price',''],list.map(p=>{
 const prices=p.sizes.map(s=>s.price)
 return `<tr class="clickable" onclick="location.hash='edit/${p.id}'"><td><div class="thumbRow">${mini(p,p.colors[0])}<div class="fitText"><b>${esc(p.name)}</b><small>${p.colors.length*p.sizes.length} variants</small></div></div></td><td>${chip(p.status)}</td><td>${stockOf(p)} in stock</td><td>${money(Math.min(...prices))}${Math.max(...prices)===Math.min(...prices)?'':' – '+money(Math.max(...prices))}</td><td>${link('Edit','edit/'+p.id,'edit')}</td></tr>`
 }).join(''))
}
function inventory(){
 return title('Inventory',link('Products','products','box'))+`<section class="box">${tools('Search bottle, color or size',['In stock','Low stock','Out of stock'])}<div id="results">${stockList()}</div></section>`
}
const stockStatus=n=>!n?'Out of stock':n<=db.threshold?'Low stock':'In stock'
function stockList(){
 const list=db.products.flatMap(variants).filter(({p,c,s,qty})=>(filter==='All'||stockStatus(qty)===filter)&&match([p.name,c.name,s.name].join(' ')))
 if(!list.length)return empty('No matching variants.')
 return table(['Product','Color','Size','Available','Status',''],list.map(({p,c,s,k,qty})=>`<tr><td><div class="thumbRow">${mini(p,c)}<a class="fitText" href="#edit/${p.id}">${esc(p.name)}</a></div></td><td>${esc(c.name)}</td><td>${esc(s.name)}</td><td><b>${qty}</b></td><td>${chip(stockStatus(qty))}</td><td>${btn('Adjust',`adjust('${p.id}','${k}')`)}</td></tr>`).join(''))
}
function adjust(pid,k){
 const p=product(pid),{c,s,qty}=variants(p).find(x=>x.k===k)
 modal('Adjust stock',`<div class="thumbRow">${mini(p,c)}<div><h3>${esc(p.name)}</h3><p class="sub">${esc(c.name)} · ${esc(s.name)}</p></div></div><form class="stack" id="adjustment"><label class="field">Available units<input type="number" id="newQty" min="0" max="999999" value="${qty}" required></label><button class="btn blue">Save stock</button></form>`)
 $('adjustment').onsubmit=e=>{e.preventDefault();const next=structuredClone(db);next.products.find(x=>x.id===pid).stock[k]=+$('newQty').value;save(next,'Stock updated')}
}


function field(label,name,value,props='',area=false){
 const id='f_'+name
 return `<label class="field">${label}${area?`<textarea id="${id}" ${props}>${esc(value)}</textarea>`:`<input id="${id}" value="${esc(value)}" ${props}>`}</label>`
}
function editor(){
 if(route==='edit'&&!product(arg))return title('Product not found',link('Products','products'))
 draft=structuredClone(route==='edit'?product(arg):{id:uid(),name:'',tag:'Water bottle',description:'',image:'',details:'',care:'',colors:[{id:'a',name:'Sky Blue',tone:0}],sizes:[{id:'a',name:'750 ml',price:3400}],stock:{'a:a':10},status:'Active'})
 const p=draft
 return `<form id="editor" onsubmit="saveProduct(event)">${title(route==='new'?'Add product':'Edit product',link('Cancel','products')+'<button class="btn blue" id="saveProductButton">Save product</button>')}
 <div class="formGrid">
 <div class="stack">
 <section class="box pad stack"><h2>Product information</h2>
 ${field('Product name','name',p.name,'required maxlength="75" placeholder="Bottle name"')}
 ${field('Category label','tag',p.tag,'maxlength="50"')}
 ${field('Description','description',p.description,'maxlength="1600"',true)}
 <details><summary style="cursor:pointer">Product details and care</summary><div class="stack" style="margin-top:14px">
 ${field('Product details','details',p.details,'maxlength="1600"',true)}
 ${field('Care instructions','care',p.care,'maxlength="1600"',true)}</div></details>
 </section>
 <section class="box pad stack"><div class="flex between"><h2>Sizes & prices</h2>${btn('Add size',`modify('sizes')`,'plus')}</div><div id="sizesEdit" class="stack">${sizeEdit()}</div></section>
 <section class="box pad stack"><div class="flex between"><h2>Colors</h2>${btn('Add color',`modify('colors')`,'plus')}</div><div id="colorsEdit" class="stack">${colorEdit()}</div></section>
 <section class="box pad stack"><h2>Inventory</h2><p class="sub">Available bottles for each color and size</p><div id="matrix">${matrix()}</div></section>
 <div class="flex"> <button class="btn blue">Save product</button>${link('Cancel','products')}</div>
 </div>
 <div class="stack">
 <section class="box pad stack"><h2>Visibility</h2><label class="field">Store status<select class="input" id="visibility">${options(['Active','Draft'],p.status)}</select></label><p class="sub">Active products appear in the store preview. Drafts are hidden.</p></section>
 <section class="box pad stack"><h2>Product photo</h2><div id="photoEdit" class="primaryPhoto photoFit" style="--pic:url('${p.image||picture}')"></div>
 <label class="btn upload">${icon('plus')}Upload photo<input type="file" accept="image/jpeg,image/png,image/webp" onchange="readPhoto(this)"></label>
 <button id="removePhoto" type="button" class="textBtn" onclick="resetPhoto()" ${p.image?'':'style="display:none"'}>Use sample photo</button>
 <p class="sub">A square JPG, PNG or WebP works best. Uploaded photos stay the same across colors.</p></section>
 </div></div></form>`
}
function sizeEdit(){
 return draft.sizes.map((s,i)=>`<div class="variantLine">${field('Size','s'+i,s.name,`required maxlength="24" oninput="syncMatrixLabels()"`)}${field('Price ('+db.currency+')','p'+i,s.price/100,'required type="number" min=".01" max="999999" step=".01"')}${removeButton('sizes',i)}</div>`).join('')
}
function colorEdit(){
 return draft.colors.map((c,i)=>`<div class="variantLine">${field('Color name','c'+i,c.name,`required maxlength="30" oninput="syncMatrixLabels()"`)}<label class="field">Swatch<select class="input" id="t${i}">${tones.map(([name],j)=>`<option value="${j}" ${j===c.tone?'selected':''}>${name}</option>`).join('')}</select></label>${removeButton('colors',i)}</div>`).join('')
}
function removeButton(type,i){
 return `<button type="button" class="round" aria-label="Remove ${type==='colors'?'color':'size'}" onclick="modify('${type}',${i})" ${draft[type].length===1?'disabled':''}>${icon('close')}</button>`
}
function matrix(){
 return table(['Color',...draft.sizes.map((s,i)=>`<span id="sizeLabel${i}">${esc(s.name)}</span>`)],draft.colors.map((c,i)=>`<tr><td id="colorLabel${i}">${esc(c.name)}</td>${draft.sizes.map(s=>`<td style="min-width:106px"><input class="stockInput" type="number" aria-label="${esc(c.name+' '+s.name)} quantity" id="stock${key(c.id,s.id)}" min="0" max="999999" required value="${draft.stock[key(c.id,s.id)]??0}"></td>`).join('')}</tr>`).join(''))
}
function syncMatrixLabels(){
 draft.sizes.forEach((s,i)=>$('sizeLabel'+i).textContent=$('f_s'+i).value)
 draft.colors.forEach((c,i)=>$('colorLabel'+i).textContent=$('f_c'+i).value)
}
function collect(){
 for(const field of ['name','tag','description','care','details'])draft[field]=$('f_'+field).value.trim()
 draft.status=$('visibility').value
 draft.sizes.forEach((s,i)=>{s.name=$('f_s'+i).value.trim();s.price=Math.round(+$('f_p'+i).value*100)})
 draft.colors.forEach((c,i)=>{c.name=$('f_c'+i).value.trim();c.tone=+$('t'+i).value})
 draft.stock=Object.fromEntries(variants(draft).map(({k})=>[k,+$('stock'+k).value]))
}
function modify(type,i){
 collect()
 const arr=draft[type]
 if(i===undefined){
  const tone=tones.findIndex((_,j)=>!draft.colors.some(c=>c.tone===j))
  arr.push(type==='sizes'?{name:'',price:arr[0].price,id:uid()}:{id:uid(),name:tones[tone]?.[0]||'',tone:Math.max(0,tone)})
 }else{
  if(route==='edit'&&product(arg)[type].some(v=>v.id===arr[i].id)&&!confirm('Remove this option and its stock when you save?'))return
  arr.splice(i,1)
 }
 $('sizesEdit').innerHTML=sizeEdit();$('colorsEdit').innerHTML=colorEdit();$('matrix').innerHTML=matrix()
}
async function readPhoto(input){
 const file=input.files[0]
 if(!file)return
 const prev=draft
 const buttons=$('editor').querySelectorAll('button:not([type="button"])')
 buttons.forEach(b=>b.disabled=true)
 try{
  if(!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error()
  const image=await createImageBitmap(file)
  if(prev!==draft){image.close();return}
  const canvas=document.createElement('canvas'),scale=Math.min(1,1080/Math.max(image.width,image.height))
  canvas.width=image.width*scale;canvas.height=image.height*scale
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);image.close()
  draft.image=canvas.toDataURL('image/jpeg',.84)
  $('photoEdit').style.setProperty('--pic',`url('${draft.image}')`);$('removePhoto').style.display=''
 }catch{toast('Choose a readable JPG, PNG or WebP photo.')}
 finally{buttons.forEach(b=>b.disabled=false);input.value=''}
}
function resetPhoto(){draft.image='';$('photoEdit').style.setProperty('--pic',`url('${picture}')`);$('removePhoto').style.display='none'}
function saveProduct(e){
 e.preventDefault();collect()
 if(!draft.name){toast('Enter a product name.');return}
 for(const arr of [draft.colors,draft.sizes]){
  if(arr.some(v=>!v.name)||new Set(arr.map(v=>v.name.toLowerCase())).size!==arr.length){toast('Enter a different name for each size and color.');return}
 }
 const next=structuredClone(db)
 if(route==='new')next.products.unshift(draft)
 else next.products[next.products.findIndex(p=>p.id===arg)]=draft
 if(save(next,'Product saved'))location.hash='products'
}
function settings(){
 return `<form class="settings stack" onsubmit="saveSettings(event)">${title('Settings','<button class="btn blue">Save changes</button>')}
 <section class="box pad stack"><h2>Store details</h2>${field('Store name','brand',db.brand,'required maxlength="40"')}
 <div class="two"><label class="field">Currency<select class="input" id="currency">${options(currencies,db.currency)}</select></label>
 ${field('Low stock threshold','threshold',db.threshold,'type="number" required min="0" max="999999"')}</div>
 <p class="sub">Changing currency updates the label on all prices and sample orders. It does not convert amounts.</p>
 ${field('Our story','story',db.story,'maxlength="3000"',true)}
 ${field('Shipping & returns','shipping',db.shipping,'maxlength="2000"',true)}
 <div class="flex"><button class="btn blue">Save changes</button>${link('Preview store','preview','eye')}</div></section>
 <section class="box pad stack"><h2>Sample data</h2><p>Changes are kept in this browser. Save a copy before switching devices or clearing your browser data.</p>
 <div class="actions">${btn('Save a copy','copyDialog()','save')}${db.orders.some(o=>o.source==='Example')?btn('Clear example orders','clearExamples()','','danger'):''}</div>
 <p class="sub">Clearing examples removes the built-in sales history. Your listings, stock counts and orders you created stay in place.</p></section></form>`
}
function clearExamples(){
 if(!confirm('Remove all built-in example orders? This can’t be undone.'))return
 const next=structuredClone(db);next.orders=next.orders.filter(o=>o.source!=='Example')
 save(next,'Example orders removed')
}
function saveSettings(e){
 e.preventDefault()
 if(!$('f_brand').value.trim()){toast('Enter a store name.');return}
 save({...db,brand:$('f_brand').value.trim(),threshold:+$('f_threshold').value,currency:$('currency').value,story:$('f_story').value.trim(),shipping:$('f_shipping').value.trim()},'Store settings updated')
}

