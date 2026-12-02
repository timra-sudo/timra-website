import { markets } from './catalog.mjs';
import { esc, formatList, intro, link } from './html.mjs';

export const creativePackages = [
  {
    id: 'workflow-sprint', label: 'Start small', name: 'Creative Workflow Sprint',
    outcome: 'Automate one repetitive task.',
    description: 'Build and test an automation for one time-consuming part of your creative production.',
    audience: 'Small agencies and teams testing automation before a larger build.',
    prices: markets.map(({ price }) => price.replace(/^\$/, 'US$')),
    scope: 'One agreed task in a fixed-scope 7-Day Workflow Fix Sprint. We agree scope, access and examples before scheduling.',
    includes: ['AI instructions and tool configuration', 'Tests using representative examples', 'Documented handover and recorded walkthrough', '14 days of in-scope fixes'],
    examples: 'Prepare ad variations, captions, creative briefs or Reel covers, organise editing assets, or automate one repeatable editing instruction.',
    cta: 'Choose Workflow Sprint',
  },
  {
    id: 'production-system', label: 'Recommended', name: 'Creative Production System',
    outcome: 'Automate your content production workflow.',
    description: 'Connect the steps your agency repeats from client brief to approved creative.',
    audience: 'Marketing agencies with recurring editing and content production.',
    prices: ['R15,000–R25,000', '£1,000–£1,750', 'US$1,500–US$2,500'],
    scope: 'One main production workflow, one client brand and agreed formats. Additional brands, formats and complex integrations may cost extra.',
    includes: ['Configured AI workflow, custom instructions, agents and reusable skills', 'Client brand rules, research and scripting where needed', 'Editing preparation, B-roll, visuals, motion graphics and overlays as scoped', 'Editable CapCut handoff where supported', 'Quality checks and human approval', 'Team training, documentation and handover'],
    examples: 'Client brief + raw footage → research and scripting → visual preparation → editing → creative variations → quality checks → human approval → ready-to-publish content.',
    cta: 'Build My Production System',
  },
  {
    id: 'creative-engine', label: 'Complete implementation', name: 'Timra Creative Engine',
    outcome: 'Connect your entire creative production system.',
    description: 'Build a system your team can operate across multiple creative workflows, brands and supporting tools.',
    audience: 'Established agencies producing recurring creative across multiple clients.',
    prices: ['R35,000–R65,000', '£2,500–£4,500', 'US$3,500–US$6,000'],
    scope: 'We agree workflows, brands, formats, revisions, supported connections and post-launch support during discovery.',
    includes: ['Connected agents, central briefs, brand systems, research and scripts', 'Video editing, batch creative and variations of hooks and calls to action', 'Higgsfield visuals, Remotion graphics, Canva assets and CapCut preparation where supported', 'Quality checks, approvals and supported publishing handoffs', 'Configured ChatGPT, Codex or Claude Code workspace as scoped', 'Reusable skills, team training, documentation and agreed support'],
    examples: 'Example scope: connect briefing, production, quality checks and handoff across several clients.',
    cta: 'Build My Creative Engine',
  },
];

const enquiry = (id) => '/contact/?package=' + id + '#enquiry';
const comparisonRows = [
  ['Workflows', 'One defined task', 'One end-to-end workflow', 'Multiple connected workflows'],
  ['Custom AI agents and instructions', 'Instructions for the agreed task', 'Custom agents and reusable instructions', 'Connected agents and reusable skills'],
  ['Brand personalisation', 'Rules for the task as needed', 'One client brand', 'Multiple brands as scoped'],
  ['Video editing automation', 'One editing task if selected', 'Editing preparation as scoped', 'Connected edit workflows as scoped'],
  ['Batch creative production', 'One variation task if selected', 'Variations as agreed', 'Custom batch workflows'],
  ['Supporting visual assets', 'For the selected task if needed', 'B-roll, graphics or overlays as scoped', 'Connected asset tools as scoped'],
  ['Editable CapCut handoff', 'If in scope and supported', 'Where technically supported', 'Where technically supported'],
  ['Quality control', 'Representative tests', 'Workflow checks and human approval', 'Custom checks and approval handoffs'],
  ['Team training', 'Recorded walkthrough', 'Team training', 'Team training as scoped'],
  ['Documentation', 'Setup and operating notes', 'System documentation and handover', 'System documentation and handover'],
  ['Post-launch support', '14 days of in-scope fixes', 'Optional support by agreement', 'Agreed support scope'],
];

function packageCards(compact) {
  return `<div class="cards package-grid">${creativePackages.map((offer, index) => `<article class="service-card package-card${index === 1 ? ' package-recommended' : ''}">
    <p class="eyebrow"><i></i>${esc(offer.label)}</p>
    <h3>${esc(offer.name)}</h3>
    ${compact ? '' : `<p class="package-outcome">${esc(offer.outcome)}</p>`}
    <p>${esc(offer.description)}</p>
    ${compact ? `<p class="package-start mono">From ${esc(offer.prices[0].split('–')[0])}</p>` : `
      <p><strong>Ideal for</strong><br>${esc(offer.audience)}</p>
      <dl class="package-prices">${markets.map((market, position) => `<div><dt>${esc(market.label ?? market.name)}</dt><dd class="mono">${esc(offer.prices[position])}</dd></div>`).join('')}</dl>
      <p class="package-scope">${index ? 'Indicative range. Final quote depends on scope and integrations. ' : ''}${esc(offer.scope)}</p>
      <details class="package-details"><summary>${index === 2 ? 'Potential inclusions' : 'What’s included'}</summary>
        ${formatList(offer.includes)}<p>${esc(offer.examples)}</p>
      </details>`}
    ${link(enquiry(offer.id), offer.cta, index === 1 ? 'button primary' : 'button outline')}
  </article>`).join('')}</div>`;
}

export function packagesSection() {
  return `<section class="section package-section" id="pricing" aria-labelledby="pricing-title"><div class="container">
    <div class="section-head"><h2 id="pricing-title">Find the right level of automation for your agency.</h2>
      <p>Start with one workflow or build a complete AI-powered creative production system.</p></div>
    ${packageCards(true)}
    <div class="package-actions">${link('/pricing/', 'View All Packages & Pricing', 'button primary')}</div>
  </div></section>`;
}

export const pricingPage = {
  path: '/pricing/',
  title: 'AI Automation Pricing for Marketing Agencies',
  heading: 'Choose how much of your creative production to automate.',
  description: 'Explore Timra’s AI automation packages for marketing agencies, from individual creative workflows to complete AI-powered content production systems.',
  intro: 'From automating one repetitive task to building a complete AI-powered creative production system, we build around the way your agency works.',
  crumbs: [],
  heroLink: `<div class="actions package-hero-actions">${link('#packages', 'Explore Packages', 'button primary')}${link('/contact/#enquiry', 'Discuss Your Project', 'text-link')}</div>`,
  render: (page) => `<link rel="stylesheet" href="/home-animation.css">${intro(page, 'Simple, clear pricing')}
    <section class="section package-section" id="packages" aria-labelledby="packages-title"><div class="container">
      <div class="section-head"><h2 id="packages-title">Implementation packages</h2><p>Project fees vary by market. Third-party software subscriptions, API usage and other running costs are separate.</p></div>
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
      <div><h2 id="support-title">Your system doesn’t have to stop evolving.</h2>
      <p class="lede">As your agency grows, your creative workflows can grow with it. We scope and quote optional support after implementation.</p>
      ${link(enquiry('ongoing-support'), 'Discuss Ongoing Support', 'button outline')}</div>
      <div class="side-panel">${formatList(['Troubleshooting and technical assistance', 'Integration maintenance', 'Minor workflow improvements and AI instruction updates', 'Additional development by agreement'])}</div>
    </div></section>
    <section class="section package-comparison" aria-labelledby="other-ai-title"><div class="container split-section">
      <h2 id="other-ai-title">Need something beyond creative production?</h2>
      <div><p>We also build custom AI agents, tools and workflows for other businesses.</p>
      ${link('/custom/', 'Explore Custom AI Automation')}</div>
    </div></section>`,
};
