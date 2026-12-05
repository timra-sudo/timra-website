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

const resultsTitle=document.querySelector('#campaign-results-title');
const viewSampleButton=document.querySelector('#campaign-view-sample');
const sampleCampaign={
  "strategy": "Make Harbourline the quick coffee stop on a Cape Town commute. Start by introducing the can, then show how it fits into the morning rush. Use the paid ads to turn curiosity into a shop visit.",
  "audience": "People who pass the shop on their way to work or public transport. They want a quick coffee stop and need a clear reason to make the detour.",
  "reels": [
    {
      "title": "Beat the morning rush",
      "hook": "07:42. Can you still make time for coffee?",
      "body": "0–3s: Close on a watch reading 07:42. 3–8s: Crack the Harbourline can and pour it over ice. 8–12s: Cut to the shop entrance. 12–15s: End on the can and ‘Try it in-store.’",
      "caption": "A small stop on a busy morning. Harbourline Cold Brew is ready for your commute.",
      "cta": "Stop by Harbourline for a sample."
    },
    {
      "title": "From the fridge to the train",
      "hook": "Coffee that can keep up with your commute.",
      "body": "Follow one commuter from the fridge to the pavement, then to the station. Cut on movement and bring the label into focus on the final shot.",
      "caption": "Grab your coffee before the next train.",
      "cta": "Save this for your next Cape Town commute."
    },
    {
      "title": "The cold-brew pour",
      "hook": "Turn the sound on for this one.",
      "body": "Record the tab opening, the ice cracking, and the pour close up. Leave space for the sound in the edit. End with the product and shop name.",
      "caption": "The sound of your first stop.",
      "cta": "Try a sample at Harbourline."
    }
  ],
  "carousels": [
    {
      "title": "Your morning, on ice",
      "hook": "Your morning, on ice.",
      "body": "Slide 1: Commuter cover. Slide 2: Harbourline can reveal. Slide 3: Grab-and-go commute shot. Slide 4: Shop entrance and sample invitation.",
      "caption": "Meet Harbourline Cold Brew. Swipe through, then come in for a taste.",
      "cta": "Save the post or send it to someone on your route."
    },
    {
      "title": "Find your first stop",
      "hook": "Already passing by? Make it your coffee stop.",
      "body": "Slide 1: Street-facing shop photo. Slide 2: A recognizable nearby landmark from the brand's footage. Slide 3: Product in the fridge. Slide 4: Shop pin and sample invite. Confirm the address and hours before publishing.",
      "caption": "Put a cold brew on your route this week.",
      "cta": "Tap the profile link for directions."
    }
  ],
  "ads": [
    {
      "title": "First stop. Cold brew.",
      "hook": "On your way to work?",
      "body": "Use a close shot of the can against a warm yellow backdrop. Set the headline above the product. Primary text: Stop by Harbourline and try our new canned cold brew.",
      "caption": "A quick stop for a cold coffee. Try Harbourline Cold Brew in-store.",
      "cta": "Get directions."
    },
    {
      "title": "Try it on your next commute",
      "hook": "Passing Harbourline this week?",
      "body": "Use a portrait cut that opens at the café door and ends on the can. Primary text: Make Harbourline your first stop and ask for a cold-brew sample.",
      "caption": "The next time you're nearby, come taste our canned cold brew.",
      "cta": "Get directions."
    }
  ],
  "calendar": [
    {
      "asset": "R1",
      "reason": "Lead with a recognizable commute moment and introduce the product."
    },
    {
      "asset": "C1",
      "reason": "Show people what the cold brew is and where they can try it."
    },
    {
      "asset": "R2",
      "reason": "Show the can fitting into a real morning routine."
    },
    {
      "asset": "A1",
      "reason": "Use a direct store-visit message once the product has been introduced."
    },
    {
      "asset": "C2",
      "reason": "Give interested visitors the practical details for finding the café."
    },
    {
      "asset": "R3",
      "reason": "Bring back attention with a short, sensory product shot."
    },
    {
      "asset": "A2",
      "reason": "Finish with a local reminder and a directions button."
    }
  ]
};

let rows=[];
let showingSample=false;

viewSampleButton.addEventListener('click',()=>{
  assets.replaceChildren();
  rows=[];
  showingSample=true;
  resultsTitle.textContent='Sample campaign · Harbourline Coffee';
  render(sampleCampaign);
  statusText.textContent='Prewritten sample campaign. No live run was used.';
  resultsTitle.focus();
});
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
  button.disabled=true;viewSampleButton.disabled=true;showingSample=false;resultsTitle.textContent='Your campaign';results.hidden=true;assets.replaceChildren();rows=[];cards.forEach(c=>{c.lastElementChild.textContent='Waiting';delete c.dataset.state;});statusText.textContent='Requesting your campaign…';
  try{
    const response=await fetch('/api/campaign',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({brief:briefInput.value}),signal:AbortSignal.timeout(180000)});
    if(!response.ok)throw Error((await response.json()).message);
    const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();let pending='',finished=false;
    while(true){const chunk=await reader.read();if(chunk.done)break;pending+=chunk.value;const lines=pending.split('\n');pending=lines.pop();for(const line of lines){const e=JSON.parse(line);if(e.message)throw Error(e.message);if(e.agent){const card=cards[['Atlas','Nova','Orbit'].indexOf(e.agent)];card.dataset.state=e.status;card.lastElementChild.textContent=e.status==='complete'?'Complete':'Working…';statusText.textContent=e.agent+' · '+card.lastElementChild.textContent;}if(e.campaign){render(e.campaign);finished=true;}}}
    if(!finished)throw Error('Connection interrupted. Please try again.');statusText.textContent='Your campaign is ready for review.';
  }catch(error){statusText.textContent=error.message;cards.filter(c=>c.dataset.state==='running').forEach(c=>{c.dataset.state='stopped';c.lastElementChild.textContent='Stopped';});}finally{button.disabled=false;viewSampleButton.disabled=false;}
};
document.querySelector('#campaign-download').onclick=()=>{
 const quote=value=>{let s=String(value);if(/^\s*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
 const csv=[['Deliverable','Content'],...rows.map(([name,...lines])=>[name,lines.join('\n\n')])].map(row=>row.map(quote).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=showingSample?'timra-sample-campaign.csv':'timra-campaign.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
