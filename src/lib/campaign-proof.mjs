import { link } from './html.mjs';

const steps = [
  {
    id: 'brief', label: 'Brief & build', image: 'forma-ai-campaign-brief', height: 576,
    alt: 'Illustrative ChatGPT workflow with the FORMA brand kit, an asset link, and a ten-piece Meta campaign brief',
    caption: 'A short instruction starts the workflow. The system checks the brand kit, assets and ad angles.',
  },
  {
    id: 'creative', label: 'Creative review', image: 'forma-ai-campaign-creative-review', height: 1056,
    alt: 'Illustrative FORMA campaign review with three Reels, two carousels, and five paid ads',
    caption: 'Ten example creatives share one offer and brand direction. Your team reviews the drafts.',
  },
  {
    id: 'schedule', label: 'Schedule', image: 'forma-meta-content-planner', height: 928,
    alt: 'Illustrative Meta Business Suite calendar with five FORMA Reels and carousels scheduled across one week',
    caption: 'Approved content goes into a publishing plan for your team to review and schedule.',
  },
  {
    id: 'measure', label: 'Measure', image: 'forma-meta-campaign-measurement', height: 1000,
    alt: 'Illustrative Meta Ads Manager and Business Suite dashboards for sales, ad spend, return on ad spend, and organic reach',
    caption: 'The example dashboard shows what to track after launch: sales, ad spend and organic reach.',
  },
];

const agents = [
  ['◎', 'Atlas', 'Research and ad strategy', 'Reviewing assets and competitor ads'],
  ['✦', 'Nova', 'Creative direction and copy', 'Writing hooks around the offer'],
  ['▦', 'Pixel', 'Production and formatting', 'Preparing drafts for review'],
];

export function campaignSystemProof() {
  return `<section class="section campaign-system-proof" id="campaign-system" aria-labelledby="campaign-system-title">
    <div class="container">
      <div class="campaign-system-grid">
        <div class="campaign-system-copy">
          <p class="eyebrow"><i></i>AI campaign systems</p>
          <h2 id="campaign-system-title">Give it the brand. <em>Get the campaign.</em></h2>
          <p class="campaign-system-lede">Generic AI can turn out off-brand slop. Timra builds AI agents, skills and workflows around your brand, your offer and what you want customers to do.</p>
          <p class="campaign-system-input">Start with a brand kit, an asset folder and one short brief. Your AI system carries the rules from one campaign to the next.</p>
          <ul class="campaign-system-agents" aria-label="Example agent handoff">
            ${agents.map(([mark, name, role, action]) => `<li>
              <span class="campaign-system-icon" aria-hidden="true">${mark}</span>
              <div><strong>${name}</strong><span>${role}</span></div>
              <small>${action}</small>
            </li>`).join('')}
          </ul>
          <p class="campaign-system-edit"><strong>Built to convert. Easy to edit.</strong> We build around editable Canva and CapCut projects so your team can review and make changes before launch.</p>
          ${link('/contact/#enquiry', 'Get your own AI campaign system', 'button primary')}
        </div>
        <fieldset class="campaign-system-display">
          <legend class="sr-only">Explore the FORMA example campaign</legend>
          ${steps.map(({id}, i) => `<input class="sr-only" type="radio" name="forma-stage" id="forma-${id}"${i === 0 ? ' checked' : ''}>`).join('')}
          <div class="campaign-system-bar"><span>FORMA campaign</span><span>Illustrative workflow</span></div>
          <div class="campaign-system-tabs">
            ${steps.map(({id, label}, i) => `<label for="forma-${id}"><span aria-hidden="true">0${i + 1}</span>${label}</label>`).join('')}
          </div>
          <div class="campaign-system-panels">
            ${steps.map(({id, label, image, height, alt, caption}) => `<figure class="campaign-system-panel" data-stage="${id}">
              <div class="campaign-system-image">
                <a href="/assets/${image}.webp" target="_blank" rel="noopener" aria-label="Open the ${label.toLowerCase()} illustration in a new tab">
                  <img src="/assets/${image}.webp" width="1000" height="${height}" alt="${alt}" loading="lazy" decoding="async">
                </a>
              </div>
              <figcaption>${id === 'measure' ? '<strong>Illustrative figures only. No measured client results.</strong>' : ''}<span>${caption}</span></figcaption>
            </figure>`).join('')}
          </div>
        </fieldset>
      </div>
    </div>
  </section>`;
}
