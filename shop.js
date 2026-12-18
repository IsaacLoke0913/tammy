'use strict'
let selected,ci=0,si=0,qty=1,view=0,bag=[]
const activeProducts=()=>db.products.filter(p=>p.status==='Active')
const zooms=['none','translateY(92%) scale(3)','translateY(-48%) scale(3)']
function initPreview(arg){
 const ps=activeProducts()
 selected=ps.find(p=>p.id===arg)||ps[0];ci=0;si=0;qty=1;view=0
 if(selected){
  const p=selected
  si=p.sizes.length>1&&p.id==='everyday'?1:0
  if(!p.stock[key(p.colors[0].id,p.sizes[si].id)]){
   const v=variants(p).find(x=>x.qty>0)
   if(v){ci=p.colors.indexOf(v.c);si=p.sizes.indexOf(v.s)}
  }
 }
 bag=bag.flatMap(it=>{
  const p=ps.find(x=>x.id===it.pid),c=p?.colors.find(x=>x.id===it.cid),s=p?.sizes.find(x=>x.id===it.sid)
  if(!c||!s||!p.stock[key(c.id,s.id)])return []
  return [lineItem(p,c,s,Math.min(it.qty,p.stock[key(c.id,s.id)]))]
 })
}
function shot(p,c){
 return `--picture:url('${p.image||picture}');--tone:${tones[c.tone][2]};--display:${p.image?'none':'block'}`
}
function showPreview(){
 const p=selected,products=activeProducts()
 const toolbar=`<div class="previewBar"><a href="#overview">${icon('home')} Seller dashboard</a><span>Store preview</span>${p?link('Edit product','edit/'+p.id,'edit'):link('Products','products')}</div>`
 if(!p){$('app').innerHTML=toolbar+empty('No active products. Set a product to Active in Products to preview it.');return}
 const c=p.colors[ci],s=p.sizes[si]
 const stock=p.stock[key(c.id,s.id)],left=stock-inBag(p,c,s)
 const gallery=p.image?['none','scale(2)']:zooms
 const info=(ic,name,body)=>body?`<details><summary>${icon(ic)}${name}</summary><p>${esc(body)}</p></details>`:''
 $('app').innerHTML=toolbar+`<div class="store" style="${shot(p,c)}">
 <header><a class="logo" href="#preview">${esc(db.brand.toLowerCase())}</a>
 <nav><button onclick="shopList()">Shop</button>${db.story?`<button onclick="story()">Our story</button>`:''}<button onclick="faq()">FAQ</button></nav>
 <button class="bag" onclick="cart()" aria-label="Open shopping bag">${icon('order')}<strong>Bag</strong><span>${sum(bag,it=>it.qty)}</span></button></header>
 ${products.length>1?`<div style="margin:20px 6% 0"><label class="field">Choose a product<select class="input" style="max-width:375px" onchange="location.hash='preview/'+this.value">${products.map(x=>`<option value="${x.id}" ${p.id===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label></div>`:''}
 <main id="shop"><section><button class="photo" onclick="zoom()" aria-label="Enlarge bottle photo"><span class="shot" style="transform:${gallery[view]}"></span><span class="zoom">${icon('zoom')}</span></button>
 <div class="choices">${gallery.map((z,i)=>`<button class="thumb" aria-label="Photo ${i+1}" aria-pressed="${i===view}" onclick="view=${i};showPreview()"><span class="shot" style="transform:${z}"></span></button>`).join('')}</div></section>
 <article><div class="tag">${esc(p.tag.toUpperCase())}</div><h1>${esc(p.name)}</h1><div id="price">${money(s.price)}</div>
 <p>${esc(p.description)}</p><hr><b>Color</b><span id="tone">${esc(c.name)}</span>
 <div class="choices">${p.colors.map((x,i)=>`<button class="dot" title="${esc(x.name)}" aria-label="${esc(x.name)}" aria-pressed="${i===ci}" style="background:${tones[x.tone][1]}" onclick="ci=${i};qty=1;showPreview()"></button>`).join('')}</div>
 <b>Size</b><div class="choices">${p.sizes.map((x,i)=>`<button class="size" aria-pressed="${i===si}" onclick="si=${i};qty=1;showPreview()">${esc(x.name)}</button>`).join('')}</div>
 <div class="buy"><div class="step"><button aria-label="Decrease quantity" onclick="qty--;showPreview()" ${qty<2?'disabled':''}>−</button>${qty}<button aria-label="Increase quantity" onclick="qty++;showPreview()" ${qty>=left?'disabled':''}>+</button></div>
 <button class="primary" onclick="addItem()" ${left<qty?'disabled':''}>${stock?left>0?'Add to bag · '+money(s.price*qty):'All stock in bag':'Sold out'}</button></div>
 ${stock>0&&stock<=db.threshold?`<p id="stockNote">Only ${stock} left in stock</p>`:''}
 ${info('box','Product details',p.details)}${info('water','Care instructions',p.care)}${info('truck','Shipping &amp; returns',db.shipping)}
 </article></main><footer>Store preview · ${db.currency} · Test orders only</footer></div>`
}
function shopList(){
 modal('Shop',activeProducts().map(p=>`<a class="thumbRow" onclick="$('modal').close()" href="#preview/${p.id}">${mini(p,p.colors[0])}<b>${esc(p.name)}</b></a>`).join(''))
}
function story(){modal('Our story',`<p style="white-space:pre-line">${esc(db.story)}</p>`)}
function faq(){modal('FAQ',`<h3>Which sizes are available?</h3><p>${esc(selected.sizes.map(s=>s.name).join(', '))}</p><h3>Can I mix colors and sizes?</h3><p>Yes. Add each combination to your bag separately.</p><h3>Can I buy a bottle today?</h3><p>This is a sample store. Test orders only update your seller dashboard.</p>`)}
function zoom(){
 $('modal').innerHTML=`<button aria-label="Close photo" class="zoomed" style="${shot(selected,selected.colors[ci])}" onclick="$('modal').close()"><span class="shot" style="transform:${selected.image?['none','scale(2)'][view]:zooms[view]}"></span></button>`
 $('modal').showModal()
}
const inBag=(p,c,s)=>bag.find(i=>i.pid===p.id&&i.cid===c.id&&i.sid===s.id)?.qty||0
function addItem(){
 const p=selected,c=p.colors[ci],s=p.sizes[si]
 const item=bag.find(i=>i.pid===p.id&&i.cid===c.id&&i.sid===s.id)
 if(inBag(p,c,s)+qty>p.stock[key(c.id,s.id)])return
 if(item)item.qty+=qty;else bag.push(lineItem(p,c,s,qty))
 qty=1;showPreview();cart()
}
function updateBag(i,n){
 const it=bag[i]
 if(n+it.qty>product(it.pid).stock[key(it.cid,it.sid)])return
 it.qty+=n
 if(it.qty===0)bag.splice(i,1)
 qty=1;showPreview();cart()
}
function cart(){
 modal('Your bag',bag.map((it,i)=>{
  const p=product(it.pid),c=p.colors.find(x=>x.id===it.cid)
  return `<div class="flex between"><div class="thumbRow">${mini(p,c)}<div><h3>${esc(it.name)}</h3><p class="sub">${esc(it.color)} · ${esc(it.size)}</p></div></div>
  <div class="flex"><button aria-label="Decrease quantity or remove" class="btn" onclick="updateBag(${i},-1)">−</button>${it.qty}<button aria-label="Increase quantity" class="btn" onclick="updateBag(${i},1)" ${it.qty>=p.stock[key(it.cid,it.sid)]?'disabled':''}>+</button><b>${money(it.qty*it.price)}</b></div></div>`
 }).join('')+(bag.length?`<div class="flex between line"><b>Subtotal (${db.currency})</b><b>${money(sum(bag,it=>it.qty*it.price))}</b></div>
 <p class="sub">A test order appears in Orders and deducts stock. No payment is taken.</p>${btn('Place test order','testOrder()','','blue')}`:'<p>Your bag is empty.</p>')+btn('Continue shopping',"$('modal').close()"))
}
function testOrder(){
 if(placeOrder('Test customer',bag,'Preview')){
  bag=[];initPreview(selected.id);showPreview()
  modal('Test order #'+(db.next-1)+' created','<p>Stock and sales have been updated in the seller dashboard. No payment was taken.</p>'+link('View orders','orders','order','blue')+btn('Keep shopping',"$('modal').close()"))
 }
}
