{
const $=id=>document.getElementById(id);
const one=$('step1'),two=$('step2'),form=$('start'),link=one.dataset.calendly;
const say=t=>{$('state').textContent=t};
let lib;
const load=()=>lib??=new Promise((ok,no)=>{
  const s=document.createElement('script');
  s.src='https://assets.calendly.com/assets/external/widget.js';
  s.onload=ok;s.onerror=()=>{lib=null;s.remove();no()};
  document.head.append(s);
});
const failed=()=>{$('spin').hidden=true;say('The calendar did not open. Please use the link below.')};
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=k=>form.elements[k].value.trim();
  one.hidden=true;two.hidden=false;scrollTo(0,0);two.querySelector('h1').focus({preventScroll:true});
  $('calendar').replaceChildren();$('spin').hidden=false;say('Opening the calendar…');
  $('direct').href=link;
  if(!link)return failed();
  try{
    await load();
    Calendly.initInlineWidget({url:link,parentElement:$('calendar'),resize:true,prefill:{name:v('name'),email:v('email'),customAnswers:{a1:v('phone')}}});
  }catch{failed()}
});
$('again').addEventListener('click',()=>{two.hidden=true;one.hidden=false;scrollTo(0,0)});
addEventListener('message',e=>{
  if(e.origin!=='https://calendly.com'||typeof e.data?.event!=='string')return;
  if(e.data.event==='calendly.event_type_viewed'){$('spin').hidden=true;say('Pick a time that works for you.')}
  if(e.data.event==='calendly.event_scheduled'){two.querySelector('h1').textContent='Your call is booked.';say('Calendly will email you the details. We look forward to talking with you.');$('again').hidden=true}
});
}
