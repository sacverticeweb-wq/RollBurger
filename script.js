const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('#nav'), progress=$('#progress'), cursor=$('#cursor'), heroBurger=$('#heroBurger'), explode=$('#explode');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

$('#menubtn')?.addEventListener('click',()=>$('#mobilemenu').classList.toggle('open'));
$$('#mobilemenu a').forEach(a=>a.addEventListener('click',()=>$('#mobilemenu').classList.remove('open')));

const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.12,rootMargin:'0px 0px -5%'});
$$('.reveal').forEach(el=>io.observe(el));

let ticking=false;
function onScroll(){
  if(ticking)return; ticking=true;
  requestAnimationFrame(()=>{
    const y=scrollY, max=document.documentElement.scrollHeight-innerHeight;
    nav?.classList.toggle('scrolled',y>20);
    if(progress) progress.style.width=`${max?y/max*100:0}%`;

    if(!reduced && innerWidth>700 && heroBurger){
      const p=Math.min(1,y/innerHeight);
      heroBurger.style.transform=`translateY(calc(-50% + ${p*55}px)) rotate(${p*8}deg) scale(${1-p*.06})`;
    }

    if(!reduced && explode){
      const r=explode.getBoundingClientRect();
      const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height*.45)));
      $$('.layer',explode).forEach((el,i)=>{
        const center=2.5, spread=(i-center)*34*p;
        el.style.transform=`translateX(-50%) translateY(${spread}px) rotate(${(i-center)*1.2*p}deg)`;
        el.style.opacity=`${.25+p*.75}`;
      });
      const img=$('img',explode); if(img) img.style.transform=`scale(${.84+p*.17}) rotate(${(p-.5)*3}deg)`;
    }
    ticking=false;
  });
}
addEventListener('scroll',onScroll,{passive:true}); onScroll();

if(!reduced && matchMedia('(pointer:fine)').matches){
  addEventListener('pointermove',e=>{ if(cursor){cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';} });
  $$('.magnetic').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.09}px,${(e.clientY-r.top-r.height/2)*.12}px)`});
    el.addEventListener('pointerleave',()=>el.style.transform='');
  });
  $$('.tilt').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-5px)`});
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });
}

const state={base:{name:'Burger Clássico',price:33.9},extra:{name:'Sem extra',price:0}};
const money=v=>`R$ ${v.toFixed(2).replace('.',',')}`;
function render(){ $('#orderName').textContent=state.base.name;$('#baseLine').textContent=state.base.name;$('#extraLine').textContent=state.extra.name;$('#orderTotal').textContent=money(state.base.price+state.extra.price); }
$$('.choice').forEach(btn=>btn.addEventListener('click',()=>{const g=btn.dataset.group;$$(`.choice[data-group="${g}"]`).forEach(b=>b.classList.remove('active'));btn.classList.add('active');state[g]={name:btn.dataset.name,price:+btn.dataset.price};render();}));
