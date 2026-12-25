{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* header and mobile menu */
  const top=$('#top'),nav=$('#nav'),menu=$('#menu'),px=$('#px');
  const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.firstElementChild.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
  menu.onclick=()=>setMenu(!nav.classList.contains('open'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  /* headings rise word by word */
  if(!calm)$$('h2').forEach(h=>{const w=h.textContent.split(' ');h.setAttribute('aria-label',h.textContent);h.innerHTML='';w.forEach((t,i)=>{const o=document.createElement('span'),n=document.createElement('span');o.className='wd';o.setAttribute('aria-hidden','true');n.style.setProperty('--i',i);n.textContent=t;o.append(n);h.append(o,' ')})});
  const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.01,rootMargin:'0px 0px -7% 0px'});
  $$('h2,[data-r],[data-o]').forEach(e=>seen.observe(e));
  /* clipped photos have no visible box, so their parent is watched */
  const seenC=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll(':scope>[data-c]').forEach(c=>c.classList.add('in'));seenC.unobserve(e.target)}}),{threshold:.08});
  new Set($$('[data-c]').map(c=>c.parentElement)).forEach(p=>seenC.observe(p));

  /* numbers count up on the first screen */
  if(!calm)$$('[data-n]').forEach(b=>{const to=+b.dataset.n,t0=performance.now()+500;const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1100));b.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(()=>b.textContent=to,2200)});

  /* scroll: compact header, warehouse photo drifts, process photo follows the step */
  const steps=$$('#steps li'),shots=$$('#stage img'),cap=$('#cap');let cur=0,tick=false;
  const show=i=>{if(i===cur)return;shots.forEach((s,k)=>{s.classList.toggle('was',k===cur);s.classList.toggle('on',k===i)});steps.forEach((s,k)=>s.classList.toggle('on',k===i));cap.textContent=steps[i].querySelector('h3').textContent;cur=i};
  const onScroll=()=>{tick=false;top.classList.toggle('min',scrollY>60);
    const line=innerHeight*(innerWidth>900?.45:.68);let i=0;steps.forEach((s,k)=>{if(s.getBoundingClientRect().top<line)i=k});show(i);
    if(!calm&&innerWidth>600){const r=px.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)px.style.transform=`translateY(${((r.top+r.height/2)/innerHeight-.5)*-7}%)`}else px.style.transform=''};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();

  /* case slider */
  const sl=$('#slider'),cards=$$('.case'),prev=$('#prev'),next=$('#next');
  const at=()=>{if(sl.scrollLeft>=sl.scrollWidth-sl.clientWidth-4)return cards.length-1;const x=cards.map(c=>Math.abs(c.offsetLeft-cards[0].offsetLeft-sl.scrollLeft));return x.indexOf(Math.min(...x))};
  const upd=()=>{const i=at();$('#cnt').textContent=`${i+1} / ${cards.length}`;prev.disabled=i===0;next.disabled=i===cards.length-1};
  const go=d=>{const i=Math.max(0,Math.min(cards.length-1,at()+d));sl.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:calm?'auto':'smooth'})};
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);sl.addEventListener('scroll',upd,{passive:true});upd();

  /* copy the phone number */
  $$('[data-copy]').forEach(b=>b.onclick=async()=>{const t=b.dataset.copy;let ok=true;
    try{await navigator.clipboard.writeText(t)}catch{const i=document.createElement('textarea');i.value=t;document.body.append(i);i.select();ok=document.execCommand('copy');i.remove()}
    b.textContent=ok?'Copied':'Press and hold the number';setTimeout(()=>b.textContent='Copy number',2000)});

  /* prototype: on the live site this form posts to /api/lead/ */
  $('#form').addEventListener('submit',e=>{e.preventDefault();$('#msg').textContent='Design prototype: this request was not sent. On the live site it goes to dispatch.'});
}
