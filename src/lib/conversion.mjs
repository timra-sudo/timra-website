import { markets } from './catalog.mjs';
import { esc, link } from './html.mjs';

const packages = [
  { name: 'Single Custom AI Agent', scope: 'One agent for a defined job, such as drafting enquiry replies or checking document intake.', startingPrice: null },
  { name: 'Custom AI Team', scope: 'Multiple agents that share work, such as qualifying an enquiry, drafting a reply and routing it for review.', startingPrice: null },
  { name: 'Complete AI Implementation', scope: 'Agents, integrations and automated processes across your tools, with testing and a handover for your team.', startingPrice: null },
];

export function packagesSection() {
  return `<section class="section services-block" id="pricing" aria-labelledby="pricing-title"><div class="container">
    <div class="section-head"><h2 id="pricing-title">Custom builds and pricing.</h2>
    <p>Implementation is quoted after we agree the scope. The number of agents, integrations and approval steps affects the quote.</p></div>
    <div class="cards">${packages.map(({ name, scope, startingPrice }) => `<article class="service-card">
      <h3>${esc(name)}</h3><p>${esc(scope)}</p>
      ${startingPrice ? `<p class="price mono">From ${esc(startingPrice)}</p>` : ''}
      ${link('/contact/#enquiry', 'Discuss My Requirements')}
    </article>`).join('')}</div>
    <div class="pricing-note">
      <p>We outline any software subscriptions and AI model usage charges before you commit. Ongoing support is optional and quoted separately.</p>
      <p>For a separate fixed-scope build, the ${link('/services/workflow-fix-sprint/', '7-Day Workflow Fix Sprint')} costs
      ${markets.map(({ label, name, price }) => esc(price) + ' (' + esc(label ?? name) + ')').join(', ')}.</p>
    </div>
  </div></section>`;
}

const questions = [
  ['Can I start with one agent?', 'Yes. We can scope one clearly defined job and agree what a good output looks like before building.'],
  ['Can you work with the tools we already use?', 'We check your tools, access permissions and available integrations before quoting.'],
  ['Who checks what the agents do?', 'We agree which actions require approval and who reviews exceptions. For example, an agent can prepare a reply for your team to check before sending it.'],
  ['What happens after the build?', 'You get operating notes and agreed training. We can quote for ongoing support if you want help maintaining or expanding the system.'],
];

export function homeFaq() {
  return `<section class="section" id="faq" aria-labelledby="home-faq-title"><div class="container split-section">
    <div><h2 id="home-faq-title">Frequently asked questions.</h2><p>We work remotely with small teams in South Africa, the UK and the US.</p></div>
    <div class="faq">${questions.map(([question, answer]) =>
      `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div>
  </div></section>`;
}
