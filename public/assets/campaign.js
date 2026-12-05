const form=document.querySelector('#campaign-form'), statusText=document.querySelector('#campaign-status'), results=document.querySelector('#campaign-results'), assets=document.querySelector('#campaign-assets');
const cards=[...document.querySelectorAll('#campaign-agents li')];
const briefInput=document.querySelector('#campaign-brief');
const exampleButton=document.querySelector('#campaign-sample');
const exampleBrief='Create a seven-day Instagram campaign for a fictional Cape Town coffee shop launching canned cold brew. Target commuters and invite them to visit the shop for a sample.';

exampleButton.addEventListener('click',()=>{
  if(briefInput.value.trim() && !window.confirm('Replace your brief with the example?'))return;
  briefInput.value=exampleBrief;
  briefInput.focus();
});

let rows=[];
function section(name,lines){
  rows.push([name,...lines]);
  const details=document.createElement('details'),title=document.createElement('summary'),body=document.createElement('p'),copy=document.createElement('button');
  title.textContent=name;body.textContent=lines.join('\n\n');copy.type='button';copy.textContent='Copy '+name;
  copy.onclick=async()=>{try{await navigator.clipboard.writeText([name,...lines].join('\n\n'));statusText.textContent='Copied to clipboard.';}catch{statusText.textContent='Select the text to copy it.';}};
  details.append(title,body,copy);assets.append(details);
}
function render(c){
  section('Strategy',[c.strategy,c.audience]);
  for(const [key,label] of [['reels','R'],['carousels','C'],['ads','A']])c[key].forEach((a,i)=>section(label+(i+1)+' · '+a.title,['Hook — '+a.hook,a.body,'Caption — '+a.caption,'CTA — '+a.cta]));
  section('Seven-day calendar',c.calendar.map((v,i)=>'Day '+(i+1)+' · '+v.asset+' — '+v.reason));results.hidden=false;
}
form.onsubmit=async event=>{
  event.preventDefault();const button=form.querySelector('button[type=submit]');if(button.disabled)return;
  button.disabled=true;results.hidden=true;assets.replaceChildren();rows=[];cards.forEach(c=>{c.lastElementChild.textContent='Waiting';delete c.dataset.state;});statusText.textContent='Requesting your campaign…';
  try{
    const response=await fetch('/api/campaign',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({brief:briefInput.value}),signal:AbortSignal.timeout(180000)});
    if(!response.ok)throw Error((await response.json()).message);
    const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();let pending='',finished=false;
    while(true){const chunk=await reader.read();if(chunk.done)break;pending+=chunk.value;const lines=pending.split('\n');pending=lines.pop();for(const line of lines){const e=JSON.parse(line);if(e.message)throw Error(e.message);if(e.agent){const card=cards[['Atlas','Nova','Orbit'].indexOf(e.agent)];card.dataset.state=e.status;card.lastElementChild.textContent=e.status==='complete'?'Complete':'Working…';statusText.textContent=e.agent+' · '+card.lastElementChild.textContent;}if(e.campaign){render(e.campaign);finished=true;}}}
    if(!finished)throw Error('Connection interrupted. Please try again.');statusText.textContent='Your campaign is ready for review.';
  }catch(error){statusText.textContent=error.message;cards.filter(c=>c.dataset.state==='running').forEach(c=>{c.dataset.state='stopped';c.lastElementChild.textContent='Stopped';});}finally{button.disabled=false;}
};
document.querySelector('#campaign-download').onclick=()=>{
 const quote=value=>{let s=String(value);if(/^\s*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
 const csv=[['Deliverable','Content'],...rows.map(([name,...lines])=>[name,lines.join('\n\n')])].map(row=>row.map(quote).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='timra-campaign.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
