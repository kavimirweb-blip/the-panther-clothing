const CATS={jackets:'Jackets & blazers',knit:'Knitwear & sweats',shirts:'Shirts, polos & tees',denim:'Denim & trousers',watches:'Watches'};
const SZ=['S','M','L','XL','XXL'],WZ=['30','32','34','36','38'];
const P=[
 {id:'varsity',n:'Racing varsity jacket',c:'jackets',t:1},
 {id:'white-jacket',n:'White quilted jacket',c:'jackets'},
 {id:'velvet-blazer',n:'Velvet evening blazer',c:'jackets',t:1},
 {id:'navy-blazer',n:'Navy piped blazer',c:'jackets'},
 {id:'leopard',n:'Leopard knit sweatshirt',c:'knit',t:1},
 {id:'red-sweater',n:'Crimson crew sweater',c:'knit'},
 {id:'tiedye-hoodie',n:'Tie-dye zip hoodie',c:'knit'},
 {id:'ivory-polo',n:'Ivory button polo',c:'shirts'},
 {id:'embroidered-shirt',n:'Embroidered ivory shirt',c:'shirts',t:1},
 {id:'navy-shirt',n:'Navy button-down shirt',c:'shirts'},
 {id:'plum-shirt',n:'Plum dress shirt',c:'shirts'},
 {id:'black-tee',n:'Black tee, orange piping',c:'shirts'},
 {id:'stonewash',n:'Stonewash heavy-stitch jeans',c:'denim',z:WZ},
 {id:'redstitch',n:'Red-stitch dark denim',c:'denim',z:WZ},
 {id:'sketch-jeans',n:'Hand-sketch print jeans',c:'denim',z:WZ,t:1},
 {id:'cord-pants',n:'Black corduroy trousers',c:'denim',z:WZ},
 {id:'wide-trousers',n:'Wide-leg chocolate trousers',c:'denim',z:WZ},
 {id:'watches',n:'Watch case, ask for models',c:'watches',z:['—'],t:1}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let list=JSON.parse(localStorage.getItem('pc_list3')||'[]'),cur='all';

/* header: transparent over the home hero, solid elsewhere */
const hd=$('#hd');
if(document.body.classList.contains('inner'))hd.classList.add('solid');
else{const onS=()=>hd.classList.toggle('solid',scrollY>40);onS();addEventListener('scroll',onS,{passive:true})}

/* hero slideshow */
if($('#hero'))(function(){
 const hero=$('#hero'),sl=$$('.slide'),dots=$('#dots'),N=sl.length,DUR=5500;let i=0,tm,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 dots.style.setProperty('--dur',DUR+'ms');
 sl.forEach((s,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(k+1)+': '+s.dataset.t);b.onclick=()=>go(k);dots.appendChild(b)});
 const bs=[...dots.children];
 function go(n){
  i=(n+N)%N;sl.forEach((s,k)=>s.classList.toggle('on',k===i));
  bs.forEach((b,k)=>{b.classList.remove('on','done');void b.offsetWidth;if(k<i)b.classList.add('done');if(k===i)b.classList.add('on')});
  $('#cn').textContent=String(i+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');$('#ct').textContent=sl[i].dataset.t;
  clearTimeout(tm);if(!reduce)tm=setTimeout(()=>go(i+1),DUR);
 }
 $('#pv').onclick=()=>go(i-1);$('#nx').onclick=()=>go(i+1);
 hero.addEventListener('mouseenter',()=>{hero.classList.add('paused');clearTimeout(tm)});
 hero.addEventListener('mouseleave',()=>{hero.classList.remove('paused');go(i)});
 let x0;hero.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
 document.addEventListener('visibilitychange',()=>{document.hidden?clearTimeout(tm):go(i)});
 go(0);
})();

/* trending carousel, no prices */
if($('#track')){
 $('#track').innerHTML=P.filter(p=>p.t).map((p,k)=>`<a class="tt" href="shop.html?c=${p.c}#pieces"><div class="im"><img src="img/${p.id}.jpg" alt="${p.n}" loading="lazy"><span class="no">0${k+1}</span></div><h3>${p.n}</h3><span>${CATS[p.c]}</span></a>`).join('');
 const step=()=>$('.tt').offsetWidth+20;
 $('#tp').onclick=()=>$('#track').scrollBy({left:-step(),behavior:'smooth'});$('#tn').onclick=()=>$('#track').scrollBy({left:step(),behavior:'smooth'});
}

/* collections list with preview */
if($('#clist')){
 const COL=[['jackets','Jackets & blazers','varsity'],['knit','Knitwear & sweats','leopard'],['shirts','Shirts, polos & tees','embroidered-shirt'],['denim','Denim & trousers','sketch-jeans'],['watches','Watches','watches']];
 $('#clist').innerHTML=COL.map((c,k)=>{const n=P.filter(p=>p.c===c[0]).length;return `<button class="crow${k?'':' on'}" data-k="${c[0]}" data-i="${k}"><span class="n">0${k+1}</span><h3>${c[1]}</h3><small>${n} piece${n>1?'s':''}</small></button>`}).join('');
 $('#cprev').innerHTML=COL.map((c,k)=>`<img src="img/${c[2]}.jpg" alt="" class="${k?'':'on'}">`).join('');
 const prev=k=>{$$('#cprev img').forEach((m,j)=>m.classList.toggle('on',j===k));$$('.crow').forEach((r,j)=>r.classList.toggle('on',j===k))};
 $$('.crow').forEach(r=>{r.onmouseenter=()=>prev(+r.dataset.i);r.onfocus=()=>prev(+r.dataset.i);r.onclick=()=>{if($('#pgrid')){setCat(r.dataset.k);$('#pieces').scrollIntoView({behavior:'smooth'})}else location.href='shop.html?c='+r.dataset.k+'#pieces'}});
}

/* filters + grid */
function drawFilters(){
 const all=[['all','All pieces',P.length]].concat(Object.entries(CATS).map(([k,l])=>[k,l,P.filter(p=>p.c===k).length]));
 $('#side').innerHTML='<h4>Shop by</h4>'+all.map(([k,l,n])=>`<button class="${cur===k?'on':''}" data-k="${k}">${l}<small>${n}</small></button>`).join('');
 $('#mtabs').innerHTML=all.map(([k,l])=>`<button class="${cur===k?'on':''}" data-k="${k}">${l}</button>`).join('');
 $$('#side button,#mtabs button').forEach(b=>b.onclick=()=>setCat(b.dataset.k));
}
function setCat(k){cur=k;drawFilters();drawGrid()}
function drawGrid(){
 const g=$('#pgrid');g.innerHTML='';
 P.filter(p=>cur==='all'||p.c===cur).forEach(p=>{
  const z=p.z||SZ,el=document.createElement('article');el.className='card';
  el.innerHTML=`<div class="im"><img src="img/${p.id}.jpg" alt="${p.n}" loading="lazy"></div><h3>${p.n}</h3><div class="pr">${CATS[p.c]}</div><div class="row"><select aria-label="Size for ${p.n}">${z.map(s=>`<option>${s}</option>`).join('')}</select><button class="add">Add to list</button></div>`;
  const btn=el.querySelector('.add'),sel=el.querySelector('select');
  btn.onclick=()=>{add(p.id,sel.value);btn.textContent='Added';setTimeout(()=>btn.textContent='Add to list',1200)};
  g.appendChild(el);
 });
}
if($('#pgrid')){const q=new URLSearchParams(location.search).get('c');if(q&&CATS[q])cur=q;drawFilters();drawGrid()}

/* list */
const save=()=>{localStorage.setItem('pc_list3',JSON.stringify(list));$('#cnt').textContent=list.reduce((a,b)=>a+b.q,0);drawList()};
function add(id,sz){const f=list.find(i=>i.id===id&&i.sz===sz);f?f.q++:list.push({id,sz,q:1});save();toast('Added to your list')}
function drawList(){
 const lb=$('#lb');
 if(!list.length){lb.innerHTML='<p class="empty">Your list is empty.<br>Add pieces and send them in one message.</p>';return}
 lb.innerHTML=list.map((i,x)=>{const p=P.find(p=>p.id===i.id);return `<div class="li"><img src="img/${p.id}.jpg" alt=""><div><b>${p.n}</b><small>Size ${i.sz}</small></div><div class="q"><button data-x="${x}" data-d="-1" aria-label="Less">−</button>${i.q}<button data-x="${x}" data-d="1" aria-label="More">+</button></div></div>`}).join('');
 lb.querySelectorAll('button').forEach(b=>b.onclick=()=>{const it=list[+b.dataset.x];it.q+=+b.dataset.d;if(it.q<1)list.splice(+b.dataset.x,1);save()});
}
function openList(o){$('#list').classList.toggle('open',o);$('#scrim').classList.toggle('open',o);$('#list').setAttribute('aria-hidden',!o)}
$('#openList').onclick=()=>openList(true);$('#closeList').onclick=()=>openList(false);$('#scrim').onclick=()=>openList(false);
$('#send').onclick=()=>{
 if(!list.length){toast('Add something first');return}
 const nm=$('#nm').value.trim();
 let t=`Hi The Panther, ${nm?'this is '+nm+'. ':''}I would like to ask about these pieces:\n`;
 list.forEach(i=>{const p=P.find(p=>p.id===i.id);t+=`- ${p.n}, size ${i.sz}, qty ${i.q}\n`});
 t+='\nPlease share price, stock and delivery. (Sent from the website concept)';
 window.open('https://wa.me/'+$('#st').value+'?text='+encodeURIComponent(t),'_blank');
};
if($('#wf'))$('#wf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 const t=`Hi The Panther, this is ${f.get('n')} from ${f.get('c')}. I run a shop and want wholesale ${f.get('t')} (about ${f.get('q')} pieces). Please share what is available.`;
 window.open('https://wa.me/917303036707?text='+encodeURIComponent(t),'_blank')};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600)}
const dr=$('#drawer');$('#menuBtn').onclick=()=>dr.classList.add('open');$('#closeMenu').onclick=()=>dr.classList.remove('open');$$('#drawer a').forEach(a=>a.onclick=()=>dr.classList.remove('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){openList(false);dr.classList.remove('open')}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach(el=>io.observe(el));
save();
