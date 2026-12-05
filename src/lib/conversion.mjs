import { packageNames } from './enquiry-options.mjs';
import { workflowSprintPrice } from './catalog.mjs';
import { esc, formatList, intro, link } from './html.mjs';

export const creativePackages = [
  {
    id: 'assistant-starter', label: 'Assist',
    description: 'Give your team one AI assistant for a recurring task.',
    audience: 'Businesses that want a tailored assistant.',
    price: 'US$100 once-off',
    timeline: '5 business days',
    inputs: 'Share one repeat task, sample inputs and a good example of the result. Your team prompts the assistant and checks its replies.',
    tools: 'One supported AI account with the needed plan and permissions.',
    includes: [
      'One assistant on one supported platform',
      'Custom instructions, brand basics, reference material and reusable prompts or skills',
      'Three agreed test tasks, a recorded walkthrough and one minor revision',
    ],
    examples: 'For briefs, client emails or draft reports. Connected workflows and ongoing support are separate.',
    cta: 'Build My AI Assistant',
  },
  {
    id: 'workflow-sprint', label: 'Automate',
    description: 'Automate one repeat task in a scoped 7-day sprint.',
    audience: 'Teams starting with automation.',
    price: workflowSprintPrice,
    timeline: '7 days',
    inputs: 'Bring real examples and access to the tools for one task. Your team tests the result and signs off.',
    tools: 'Access to the apps used for the task. We confirm any paid plan or usage fees before kickoff.',
    includes: ['One workflow and one workstation where needed', 'Setup, practical tests and a before-and-after benchmark', 'Documented handover and recorded walkthrough', '14 days of in-scope fixes'],
    examples: 'Examples include ad variations, captions, briefs, Reel covers and file prep.',
    cta: 'Automate My Workflow',
  },
  {
    id: 'production-system', label: 'Connect', recommended: true,
    description: 'Connect your client brief to approved creative.',
    audience: 'Agencies producing content regularly.',
    price: 'US$1,500–US$2,500',
    indicative: true,
    timeline: '2–4 weeks',
    inputs: 'Share one brand kit, briefs, footage and examples. Your editor reviews and approves the work.',
    tools: 'An agreed ChatGPT Codex or Claude Code setup and the creative tools in scope, such as CapCut or Canva.',
    includes: ['One end-to-end workflow, one brand and one workstation where needed', 'Custom agents and reusable skills for your brand rules, research and scripting', 'Configured ChatGPT Codex or Claude Code setup and agreed creative tools', 'Editing preparation, B-roll, visuals, motion graphics and overlays as scoped', 'Editable CapCut or Canva handoff where supported', 'Quality checks and human approval', 'Installation, testing, benchmarks, team training and documented handover'],
    examples: 'Client brief + raw footage → research and scripting → visual preparation → editing → creative variations → quality checks → human approval → ready-to-publish content.',
    cta: 'Build My Production System',
  },
  {
    id: 'creative-engine', label: 'Scale',
    description: 'Connect multiple workflows and client brands.',
    audience: 'Agencies producing creative for several clients.',
    price: 'US$3,500–US$6,000',
    indicative: true,
    timeline: '6–8 weeks',
    inputs: 'Share each brand’s assets and rules. Assign reviewers and a publishing owner. Your agency approves work and controls what goes live.',
    tools: 'An agreed AI workspace and access to each creative, planning and publishing tool in scope.',
    includes: ['Agreed workflows, brands and workstations with connected agents and brand rules', 'Video editing, batch creative and variations of hooks and calls to action', 'Higgsfield visuals, Remotion graphics, Canva assets and CapCut preparation where supported', 'Quality checks, approvals, and planning or scheduling on supported channels as scoped', 'Configured ChatGPT, Codex or Claude Code workspace as scoped', 'Installation, benchmarks, training and handover, with health checks where scoped'],
    examples: 'Example scope: connect briefing, production, quality checks and handoff across several clients.',
    cta: 'Build My Creative Engine',
  },
].map(offer => ({ ...offer, name: packageNames[offer.id] }));

const enquiry = (id) => '/contact/?package=' + id + '#enquiry';
const comparisonRows = [
  ['Workflows', 'One recurring task', 'One defined task', 'One end-to-end workflow', 'Multiple connected workflows'],
  ['Custom AI agents and instructions', 'Custom instructions and prompts', 'Instructions for the agreed task', 'Custom agents and reusable instructions', 'Connected agents and reusable skills'],
  ['Brand personalisation', 'Basic brand settings', 'Rules for the task as needed', 'One client brand', 'Multiple brands as scoped'],
  ['Video editing automation', 'Editing guidance', 'One editing task if selected', 'Editing preparation as scoped', 'Connected edit workflows as scoped'],
  ['Batch creative production', 'Agreed prompts', 'One variation task if selected', 'Variations as agreed', 'Custom batch workflows'],
  ['Supporting visual assets', 'Reference material', 'For the selected task if needed', 'B-roll, graphics or overlays as scoped', 'Connected asset tools as scoped'],
  ['Editable CapCut or Canva projects', 'Separate scope', 'If in scope and supported', 'Where technically supported', 'Where technically supported'],
  ['Quality control', 'Three agreed tests', 'Representative tests', 'Workflow checks and human approval', 'Custom checks and approval handoffs'],
  ['Team training', 'Recorded walkthrough', 'Recorded walkthrough', 'Team training', 'Team training as scoped'],
  ['Documentation', 'Setup and usage notes', 'Setup and operating notes', 'System documentation and handover', 'System documentation and handover'],
  ['Post-launch support', 'One minor revision', '14 days of in-scope fixes', 'Optional support by agreement', 'Agreed support scope'],
];

function packageCards(compact) {
  return `<div class="cards package-grid">${creativePackages.map((offer) => `<article class="service-card package-card${offer.recommended ? ' package-recommended' : ''}">
    <p class="eyebrow"><i></i>${esc(offer.label)}${offer.recommended ? ' · Recommended' : ''}</p>
    <h3>${esc(offer.name)}</h3>
    <p>${esc(offer.description)}</p>
    <p class="package-start mono">${esc(compact && offer.indicative ? "From " + offer.price.split("–")[0] : offer.price)}</p>
    ${compact ? "" : `
      <p><strong>Setup:</strong> ${esc(offer.timeline)}<br>${esc(offer.audience)}</p>
      <details class="package-details"><summary>${offer.id === 'creative-engine' ? 'Potential inclusions' : 'What’s included'}</summary>
        ${formatList(offer.includes)}<p>${esc(offer.examples)}</p>
      </details>
      <details class="package-details"><summary>What your team provides</summary>
        <p>${esc(offer.inputs)}</p><p><strong>Accounts and software:</strong> ${esc(offer.tools)}</p>
      </details>`}
    ${link(enquiry(offer.id), offer.cta, offer.recommended ? 'button primary' : 'button outline')}
  </article>`).join('')}</div>`;
}

export function packagesSection() {
  return `<section class="section package-section" id="pricing" aria-labelledby="pricing-title"><div class="container">
    <div class="section-head"><h2 id="pricing-title">The right AI system for your business.</h2>
      </div>
    ${packageCards(true)}
    <div class="package-actions">${link('/pricing/', 'Explore Packages & Pricing', 'button primary')}</div>
  </div></section>`;
}

export const pricingPage = {
  path: '/pricing/',
  title: 'AI Assistant & Creative Automation Pricing',
  heading: 'Start with one assistant. Scale to a complete AI system.',
  description: 'Compare Timra’s custom AI assistants, workflow sprints and creative production systems for marketing agencies.',
  intro: 'Start with one task or get a complete system for your agency.',
  crumbs: [], crumbLabel: 'Pricing', motionStyles: true,
  heroLink: `<div class="actions package-hero-actions">${link('#packages', 'Explore Packages', 'button primary')}${link('/contact/#enquiry', 'Discuss Your Project', 'text-link')}</div>`,
  render: (page) => `${intro(page, 'Simple, clear pricing')}
    <section class="section package-section" id="packages" aria-labelledby="packages-title"><div class="container">
      <div class="section-head"><h2 id="packages-title">Implementation packages</h2><p>Prices are in US dollars. Setup estimates start once we have your brief, assets and access. We confirm dates, required plans and separate software costs in your quote.</p></div>
      ${packageCards(false)}
    </div></section>
    <section class="section package-comparison" aria-labelledby="comparison-title"><div class="container">
      <div class="section-head"><h2 id="comparison-title">Compare the scope</h2></div>
      <div class="package-scroll" role="region" aria-labelledby="comparison-title" tabindex="0">
        <table><thead><tr><th scope="col">Capability</th>${creativePackages.map(({ name }) => `<th scope="col">${esc(name)}</th>`).join('')}</tr></thead>
        <tbody>${comparisonRows.map(([label, ...items]) => `<tr><th scope="row">${esc(label)}</th>${items.map(item => `<td>${esc(item)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      </div>
    </div></section>
    <section class="section" aria-labelledby="support-title"><div class="container split-section">
      <div><h2 id="support-title">Keep your system working as you grow.</h2>
      <p class="lede">Get help with fixes and updates after handover. We quote new integrations and major features separately.</p>
      ${link(enquiry('ongoing-support'), 'Discuss Ongoing Support', 'button outline')}</div>
      <div class="side-panel">${formatList(['Troubleshooting and technical assistance', 'Integration maintenance', 'Minor workflow improvements and AI instruction updates', 'Additional development by agreement'])}</div>
    </div></section>
    <section class="section package-comparison" aria-labelledby="other-ai-title"><div class="container split-section">
      <h2 id="other-ai-title">Need something beyond creative production?</h2>
      <div><p>We also build custom AI agents, tools and workflows for other businesses.</p>
      ${link('/custom/', 'Explore Custom AI Automation')}</div>
    </div></section>`,
};
