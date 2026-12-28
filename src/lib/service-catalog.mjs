import { bookingUrl, packageBookingUrls } from './booking.mjs';
import { esc, icon, link } from './html.mjs';

export const paidSocialPath = '/services/paid-social-ads-automation/';
const creativePath = '/services/creative-automation/';
const adGuide = '/insights/automate-paid-social-ad-variations/';

const services = [
  {
    id: 'capcut-workflow', title: 'CapCut Workflow Automation',
    benefit: 'Move from raw footage to a first cut your editor can open and refine.',
    outcome: 'A pilot edit your team can open in CapCut Desktop, where compatible.',
    evidence: 'Concept • first-cut review',
    image: ['/assets/timra-first-cut-review-640.webp', 640, 360, 'Illustrative first-cut review workspace showing a short-form draft and timeline'],
    path: '/results/#production-sample-title', action: 'View Reel example',
    details: 'Start with idea-to-script or scope a pilot edit with linked media, an MP4 and an editable CapCut Desktop project. Timra checks compatibility before setup.',
    fiverr: 'build-your-social-media-content-automation-system-with-capcut',
  },
  {
    id: 'content-production', title: 'AI Content Production System',
    benefit: 'Turn one brief into brand-ready Reels, carousels and ad drafts.',
    outcome: 'A reusable production workspace configured around your brand rules.',
    evidence: 'Concept • FORMA campaign',
    image: ['/assets/forma-editable-campaign-capcut-canva-640.webp', 640, 362, 'Illustrative FORMA campaign with editable CapCut and Canva assets'],
    path: creativePath, action: 'How it works', packageId: 'production-system',
    details: 'Start with one format or connect several formats in one workspace. Timra configures research, scripting, design and review around your brand rules and trains your team.',
    fiverr: 'edit-short-form-videos-reels-and-video-ads-with-ai',
  },
  {
    id: 'paid-social', title: 'Paid Social Ads Automation',
    benefit: 'Give your team more distinct ad angles to approve, test and learn from.',
    outcome: 'A workflow for testing different buyer objections in one campaign.',
    evidence: 'Concept • creative review',
    image: ['/assets/forma-ai-campaign-creative-review.webp', 1000, 1056, 'Illustrative FORMA creative review with three ad variants'],
    path: paidSocialPath, action: 'View walkthrough',
    details: 'Scope a repeatable brief-to-variant workflow and an approval queue. Add a reporting handoff from an agreed source if the account and access allow it.',
  },
  {
    id: 'ai-assistants', title: 'Custom AI Assistants',
    benefit: 'Give repeat jobs to a ChatGPT or Claude assistant that follows your rules.',
    outcome: 'An assistant configured for one recurring task or a set of related roles.',
    evidence: 'Concept • assistant workspace',
    path: '/services/custom-ai-agents/', action: 'View use cases', packageId: 'assistant-starter',
    details: 'Define one job or a set of related roles. Timra adds your instructions and approved knowledge, tests real examples and hands over a workspace your team can run.',
    fiverr: 'create-custom-chatgpt-and-claude-ai-assistants',
  },
];

function enquire(service, className = 'text-link') {
  const url = new URL(packageBookingUrls[service.packageId] ?? bookingUrl);
  url.searchParams.set('a2', 'I’m interested in ' + service.title + '.');
  return `<a class="${className}" href="${esc(url.href)}" target="_blank" rel="noopener">Enquire<span class="sr-only"> about ${esc(service.title)}</span>${icon()}</a>`;
}

function assistantVisual() {
  return `<div class="catalog-assistant">
    <div class="catalog-assistant-window" aria-label="Illustrative assistant workspace">
      <div class="catalog-window-top"><span aria-hidden="true">✳</span><strong>Briefing assistant</strong></div>
      <p>Turn our client notes into a first draft.</p>
      <ul>
        <li>Apply the client’s tone and rules</li>
        <li>Flag missing details</li>
        <li>Send the draft for review</li>
      </ul>
    </div>
  </div>`;
}

function cardVisual(service, featured) {
  if (!service.image) return assistantVisual();
  const [path, width, height, alt] = service.image;
  return `<div class="catalog-image catalog-image--${service.id}"><img src="${path}" width="${width}" height="${height}" alt="${esc(alt)}" loading="${featured ? 'eager' : 'lazy'}" decoding="async"></div>`;
}

function card(service, featured) {
  const heading = `${service.id}-title`;
  return `<article class="catalog-card" aria-labelledby="${heading}">
    <figure class="catalog-visual">
      ${cardVisual(service, featured)}
      <figcaption>${esc(service.evidence)}</figcaption>
    </figure>
    <div class="catalog-card-copy">
      <h3 id="${heading}">${esc(service.title)}</h3>
      <p>${esc(service.benefit)}</p>
      <p class="catalog-card-outcome">${esc(service.outcome)}</p>
      <div class="catalog-card-actions">
        ${link(service.path, service.action)}
        ${enquire(service, 'button primary')}
      </div>
      <details>
        <summary>What’s included</summary>
        <p>${esc(service.details)}</p>
        ${service.fiverr ? link('https://www.fiverr.com/timra_ops/' + service.fiverr, 'View Fiverr packages', 'text-link', '↗', true) : link(adGuide, 'Read the ad variation guide')}
      </details>
    </div>
  </article>`;
}

export const servicesPage = {
  path: '/services/', title: 'AI Automation Services for Marketing Agencies',
  heading: 'Turn client briefs into editable creative.',
  description: 'Explore Timra’s AI content production systems, CapCut workflows, paid social ads automation and custom assistants for marketing agencies.',
  render: (page) => `<div class="catalog-page">
    <header class="catalog-hero">
      <div class="container catalog-hero-grid">
        <div>
          <p class="catalog-kicker">AI automation for marketing agencies</p>
          <h1>${esc(page.heading)}</h1>
          <p class="catalog-lede">Timra builds custom AI production systems for agencies that make Reels, carousels and ads. Your team briefs once, gets a head start on the creative and stays in control of the edit.</p>
          ${link('#service-catalog', 'Explore services', 'button primary', '↓')}
        </div>
        <figure class="catalog-hero-proof" aria-labelledby="catalog-proof-title">
          <img src="/assets/timra-chatgpt-capcut-reel-edit.webp" width="432" height="768" alt="Frame from Timra’s finished Reel showing the CapCut timeline and captions" fetchpriority="high" decoding="async">
          <figcaption>
            <p class="catalog-kicker">From Timra’s editing work</p>
            <h2 id="catalog-proof-title">A real Reel and its edit timeline.</h2>
            ${link('/results/#production-sample-title', 'See the CapCut example')}
          </figcaption>
        </figure>
      </div>
    </header>
    <section class="catalog-products" id="service-catalog" aria-labelledby="catalog-title">
      <div class="container">
        <div class="catalog-section-head">
          <h2 id="catalog-title">Explore Timra’s services</h2>
          ${link('/pricing/', 'Compare Timra packages')}
        </div>
        <div class="catalog-grid">
          ${services.map((service, index) => card(service, index === 0)).join('')}
        </div>
      </div>
    </section>
    <section class="catalog-handover" aria-labelledby="catalog-after-title">
      <div class="container">
        <h2 id="catalog-after-title">What your team gets at handover</h2>
        <ul>
          <li><strong>A tested workflow</strong><span>We build and review it on a real brief together.</span></li>
          <li><strong>Files your editors can pick up</strong><span>Get editable assets in the tools agreed for your build.</span></li>
          <li><strong>A walkthrough for the next brief</strong><span>Know what to give the system, what to check and when to approve.</span></li>
        </ul>
      </div>
    </section>
    <section class="catalog-founder" aria-labelledby="catalog-founder-title">
      <div class="container catalog-founder-grid">
        <img src="/assets/henk-oelofse-480.webp" width="480" height="480" alt="Henk Oelofse, founder of Timra" loading="lazy" decoding="async">
        <div>
          <p class="catalog-kicker">Meet Timra</p>
          <h2 id="catalog-founder-title">Built by a paid-social editor.</h2>
          <p>Timra is led by Henk Oelofse. He builds around the decisions an agency actually makes, from which buyer objection to test to what an editor needs for a clean handoff. Timra starts with your offer, brand rules and approval process so the workflow fits the jobs your team already does.</p>
          <div class="catalog-founder-actions">${link('/about/', 'Meet Henk')}${link('/results/', 'See Timra’s production work')}</div>
        </div>
      </div>
    </section>
    <div class="container catalog-other">
      ${link('/custom/', 'Explore custom AI tools and business workflows')}
      ${link('/services/workflow-fix-sprint/', 'See the Workflow Fix Sprint')}
    </div>
  </div>`,
};

const paidSocial = services.find(({ id }) => id === 'paid-social');

export const paidSocialPage = {
  path: paidSocialPath, title: 'Paid Social Ads Automation for Marketing Agencies',
  heading: 'Paid Social Ads Automation',
  description: 'See how Timra can build a paid social workflow that turns one brief into distinct ad variants, an approval queue and a performance reporting handoff.',
  service: true, crumbs: [['Services', '/services/']],
  render: (page) => `<div class="catalog-page">
    <header class="catalog-hero">
      <div class="container catalog-paid-hero">
        ${link('/services/', 'All services')}
        <p class="catalog-kicker">For performance and paid-social teams</p>
        <h1>${esc(page.heading)}</h1>
        <p class="catalog-lede">Turn one client brief into ad variants built around different reasons to buy. Your team approves the creative and can compare each angle after launch.</p>
        <div class="catalog-enquire">${enquire(paidSocial, 'button primary')}</div>
      </div>
    </header>
    <section class="catalog-products" aria-labelledby="paid-walkthrough">
      <div class="container">
        <div class="catalog-section-head">
          <div><p class="catalog-kicker">Illustrative walkthrough</p><h2 id="paid-walkthrough">From brief to test report</h2></div>
          ${link(adGuide, 'Read the workflow guide')}
        </div>
        <ol class="catalog-steps">
          <li>
            <div class="catalog-stage-preview catalog-variants">
              <p>Same offer. Three angles.</p>
              <ul><li>Show the manual workload</li><li>Show what setup takes</li><li>Show how it fits an agency</li></ul>
            </div>
            <div class="catalog-stage-copy"><h3>Draft variants</h3><p>Use approved inputs to draft a hook, script and opening visual for each buyer objection.</p></div>
          </li>
          <li>
            <div class="catalog-stage-preview catalog-stage-image"><img src="/assets/forma-ai-campaign-creative-review.webp" width="1000" height="1056" alt="Concept FORMA campaign review with three draft creatives" decoding="async"></div>
            <div class="catalog-stage-copy"><h3>Review and approve</h3><p>Check the claims, brand fit and edit. Your team approves what’s ready to launch.</p></div>
          </li>
          <li>
            <div class="catalog-stage-preview catalog-report">
              <p>Reporting preview</p>
              <table><thead><tr><th scope="col">Metric</th><th scope="col">Result</th></tr></thead>
                <tbody><tr><th scope="row">Spend</th><td>—</td></tr><tr><th scope="row">Conversions</th><td>—</td></tr><tr><th scope="row">Cost per result</th><td>—</td></tr></tbody>
              </table>
            </div>
            <div class="catalog-stage-copy"><h3>Compare test results</h3><p>After launch, match variants to results from your agreed reporting source and decide what to test next.</p></div>
          </li>
        </ol>
        <p class="catalog-scope">Reporting, integrations and publishing handoff are scoped around your tools and permissions. This example shows the process with no performance data.</p>
      </div>
    </section>
    <section class="catalog-founder" aria-labelledby="paid-next-title"><div class="container catalog-paid-hero">
      <h2 id="paid-next-title">Start with one campaign.</h2>
      <p>Bring the offer, existing creative and the next test you want to run. We’ll agree what to automate, what your team approves and what the handoff includes.</p>
      <div class="catalog-enquire">${enquire(paidSocial, 'button primary')}</div>
    </div></section>
  </div>`,
};
