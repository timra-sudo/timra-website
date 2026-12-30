import { packageNames } from './enquiry-options.mjs';
import { workflowSprintPrice } from './catalog.mjs';
import { bookingLink, esc, formatList, intro, link } from './html.mjs';

// Keep the existing IDs: these match the live Calendly package-selection answers.
export const creativePackages = [
  {
    id: 'assistant-starter', label: 'Explore', comingSoon: true,
    description: 'Explore AI agents and creative automation on your own.',
    audience: 'Businesses curious about AI workflows.',
    price: 'FREE',
    inputs: 'Your own sample task, brand notes and examples.',
    tools: 'A supported AI account; applicable software costs are separate.',
    includes: ['Selected AI agents and skills', 'Basic creative workflows', 'Installation instructions', 'Getting-started guidance'],
    examples: 'A self-guided kit, not a customised build.',
    cta: 'Get My Starter Kit',
  },
  {
    id: 'workflow-sprint', label: 'Automate',
    description: 'Hand over one repetitive task to your own AI workflow.',
    audience: 'Businesses starting with one specific process.',
    price: workflowSprintPrice,
    inputs: 'Share real examples, your brand rules and access to the agreed tools.',
    tools: 'Access to the apps used for the workflow. We confirm paid plans and usage costs before kickoff.',
    includes: ['One customised AI workflow', 'Relevant agents and skills', 'Configuration and implementation', 'Brand-specific instructions', 'Testing and a recorded walkthrough', 'Documented handover'],
    examples: 'For ad variations, captions, briefs, Reel covers or file prep.',
    cta: 'Build My Workflow',
  },
  {
    id: 'production-system', label: 'Connect', recommended: true,
    description: 'Produce more content with a connected AI creative team built for your brand.',
    audience: 'Businesses and agencies producing content regularly.',
    price: 'US$499–$999',
    inputs: 'Share your brand kit, briefs, footage and examples. Your team reviews and approves the work.',
    tools: 'An agreed ChatGPT Codex or Claude Code setup and creative tools such as CapCut or Canva, where supported.',
    includes: ['Multiple connected AI agents and brand-specific creative instructions', 'Research and scripting workflows', 'Video editing, Reels, carousels, covers and Stories as scoped', 'Creative quality checks and human review', 'Integration with relevant production tools', 'Team training and system handover'],
    examples: 'Example: turn a brief and raw footage into on-brand content your editors can finish and approve.',
    cta: 'Build My AI Team',
  },
  {
    id: 'creative-engine', label: 'Scale',
    description: 'Connect multiple client brands, creative workflows and campaign processes.',
    audience: 'Agencies that need an advanced customised system.',
    price: 'US$1,500–$3,000+',
    inputs: 'Share each brand’s assets and rules. Assign reviewers and a publishing owner.',
    tools: 'An agreed AI workspace and access to creative, planning, advertising and publishing tools in scope.',
    includes: ['End-to-end workflows for multiple client brands', 'Paid ad production and creative testing workflows', 'Publishing automation and performance reporting as scoped', 'Advanced tool integrations, custom agents and skills', 'Team onboarding and additional support as agreed'],
    examples: 'Example scope: connect briefing, production, quality checks, approvals and delivery across clients.',
    cta: 'Automate My Agency',
  },
].map(offer => ({ ...offer, name: packageNames[offer.id] }));

const comparisonRows = [
  ['Implementation', 'Self-guided', 'Custom setup for one workflow', 'Connected creative team', 'Advanced agency system'],
  ['Agents and instructions', 'Selected agents and skills', 'Customised for one task', 'Brand-specific agents and skills', 'Connected agents across workflows'],
  ['Brand personalisation', 'Do it yourself', 'Brand rules for the task', 'Custom creative instructions', 'Multiple brands as scoped'],
  ['Creative production', 'Basic workflows', 'One process as selected', 'Reels, carousels, covers and Stories as scoped', 'End-to-end production and ad workflows'],
  ['Publishing and reporting', 'Do it yourself', 'If selected and supported', 'As scoped', 'Connected workflows as scoped'],
  ['Quality checks', 'Do it yourself', 'Test the agreed workflow', 'Creative checks and human approval', 'Custom checks and approval handoffs'],
  ['Setup and training', 'Installation guide', 'Video walkthrough', 'Team training and handover', 'Team onboarding as agreed'],
  ['Ongoing support', 'Not included', 'Optional, quoted separately', 'Optional, quoted separately', 'Agreed support scope'],
];

function packageCards(compact) {
  return `<div class="cards package-grid">${creativePackages.map((offer) => `<article class="service-card package-card${offer.recommended ? ' package-recommended' : ''}">
    <p class="eyebrow"><i></i>${esc(offer.label)}${offer.recommended ? ' · Recommended' : ''}</p>
    <h3>${esc(offer.name)}</h3>
    <p>${esc(offer.description)}</p>
    <p class="package-start mono">${esc(offer.price)}</p>
    ${compact ? "" : `
      <p>${esc(offer.audience)}</p>
      <details class="package-details"><summary>${offer.id === 'creative-engine' ? 'Potential inclusions' : 'What’s included'}</summary>
        ${formatList(offer.includes)}<p>${esc(offer.examples)}</p>
      </details>
      <details class="package-details"><summary>What your team provides</summary>
        <p>${esc(offer.inputs)}</p><p><strong>Accounts and software:</strong> ${esc(offer.tools)}</p>
      </details>`}
    ${offer.comingSoon
      ? '<p class="small"><strong>Coming soon.</strong> Not available to download yet.</p><button class="button outline" type="button" disabled>Get My Starter Kit</button>'
      : bookingLink(offer.cta, offer.recommended ? 'button primary' : 'button outline', offer.id)}
  </article>`).join('')}</div>`;
}

export function packagesSection() {
  return `<section class="section package-section" id="pricing" aria-labelledby="pricing-title"><div class="container">
    <div class="section-head"><h2 id="pricing-title">The right AI system for your business.</h2><p>Launch prices in USD. One-time implementation for paid builds; final price depends on scope.</p></div>
    ${packageCards(true)}
    <div class="package-actions">${link('/pricing/', 'Explore My Options', 'button primary')}</div>
  </div></section>`;
}

export const pricingPage = {
  path: '/pricing/',
  title: 'AI Workflow and Creative Team Pricing',
  heading: 'Start with one workflow. Build your own AI team.',
  description: 'Explore Timra’s launch pricing for a free starter kit (coming soon), custom AI workflows from US$149, AI creative teams and advanced agency automation.',
  intro: 'Choose a system that fits the work you need to get done.',
  crumbs: [], crumbLabel: 'Pricing', motionStyles: true,
  heroLink: `<div class="actions package-hero-actions">${link('#packages', 'Explore My Options', 'button primary')}${bookingLink('Discuss My Project', 'text-link')}</div>`,
  render: (page) => `${intro(page, 'Simple, clear pricing')}
    <section class="section package-section" id="packages" aria-labelledby="packages-title"><div class="container">
      <div class="section-head"><h2 id="packages-title">Launch pricing</h2><p>Prices are in USD. Paid builds are one-time implementation fees; your final quote depends on the scope and complexity. Third-party subscriptions and usage costs may be separate. Optional ongoing support is quoted separately.</p></div>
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
      <p class="lede">Optional maintenance and optimisation is available after handover. We quote support, new integrations and larger changes based on your requirements.</p>
      ${bookingLink('Discuss My Ongoing Support', 'button outline')}</div>
      <div class="side-panel">${formatList(['Troubleshooting and technical assistance', 'Integration maintenance', 'Minor workflow improvements and AI instruction updates', 'Additional development by agreement'])}</div>
    </div></section>
    <section class="section package-comparison" aria-labelledby="other-ai-title"><div class="container split-section">
      <h2 id="other-ai-title">Need something beyond creative production?</h2>
      <div><p>We also connect AI agents and tools into working systems for other businesses.</p>
      ${link('/custom/', 'Explore Custom AI Automation')}</div>
    </div></section>`,
};
