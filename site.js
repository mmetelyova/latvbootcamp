{
const to='latvbootcamp@gmail.com';
const mail=(id,note,what,make)=>{
  const f=document.getElementById(id);
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const [subject,lines]=make(k=>f.elements[k].value.trim());
    location.href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\r\n'));
    document.getElementById(note).textContent='Your '+what+' is not sent yet. Press Send in your email app. If no email opened, write to '+to+'.';
  });
};
const forms={
'form':['note','application',v=>['LA TV Bootcamp application: '+v('name'),['Name: '+v('name'),'Email: '+v('email'),'Company and role: '+v('work'),'','Why I want to attend:',v('why')]]],
'contact-form':['c-note','message',v=>[v('subject'),['Name: '+v('name'),'Email: '+v('email'),'',v('message')]]],
'host-form':['h-note','form',v=>['Host a bootcamp: '+v('company')+', '+v('city')+', '+v('state'),['Company: '+v('company'),'First name: '+v('first'),'Last name: '+v('last'),'Job title: '+v('title'),'Email: '+v('email'),'Company website: '+v('site'),'City and state to host in: '+v('city')+', '+v('state')]]]
};
for(const id in forms)if(document.getElementById(id))mail(id,...forms[id]);
}
{
const bar=document.querySelector('.bar'),burger=bar.querySelector('.burger'),groups=[...bar.querySelectorAll('.g')];
const set=(box,on)=>{box.classList.toggle('open',on);box.querySelector(':scope>button').setAttribute('aria-expanded',on)};
const closeAll=()=>{groups.forEach(g=>set(g,false));set(bar,false)};
groups.forEach(g=>{
  g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){groups.forEach(o=>set(o,o===g))}});
  g.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set(g,false)});
  g.addEventListener('focusout',e=>{if(!g.contains(e.relatedTarget))set(g,false)});
  g.querySelector('button').addEventListener('click',e=>{
    const on=e.pointerType==='mouse'||!g.classList.contains('open');
    groups.forEach(o=>set(o,o===g&&on));
  });
});
burger.addEventListener('click',()=>set(bar,!bar.classList.contains('open')));
bar.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeAll));
addEventListener('keydown',e=>{if(e.key==='Escape'){const b=bar.querySelector('.g.open>button')||(bar.classList.contains('open')&&burger);closeAll();if(b)b.focus()}});
addEventListener('pointerdown',e=>{if(!bar.contains(e.target))closeAll()});
}
{
const list=document.getElementById('logos');
if(list){
  const go=dir=>{
    const step=list.children[1].offsetLeft-list.children[0].offsetLeft,end=list.scrollWidth-list.clientWidth;
    const n=Math.max(1,Math.floor(list.clientWidth/step)-1);
    const to=dir>0?(list.scrollLeft>=end-4?0:list.scrollLeft+n*step):(list.scrollLeft<=4?end:list.scrollLeft-n*step);
    list.scrollTo({left:to,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  };
  document.querySelector('.prev').addEventListener('click',()=>go(-1));
  document.querySelector('.next').addEventListener('click',()=>go(1));
}
}
