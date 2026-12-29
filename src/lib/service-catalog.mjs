import { bookingUrl, packageBookingUrls } from './booking.mjs';
import { esc, icon, link } from './html.mjs';

export const paidSocialPath = '/services/paid-social-ads-automation/';
const adGuide = '/insights/automate-paid-social-ad-variations/';
function enquire(service, className = 'text-link') {
  const url = new URL(packageBookingUrls[service.packageId] ?? bookingUrl);
  url.searchParams.set('a2', 'I’m interested in ' + service.title + '.');
  return `<a class="${className}" href="${esc(url.href)}" target="_blank" rel="noopener">Enquire<span class="sr-only"> about ${esc(service.title)}</span>${icon()}</a>`;
}

const offers = [
  {
    id: 'content-production', short: 'Organic content', title: 'Organic Content Creation + Social Media Management',
    fit: 'Social teams juggling client calendars', benefit: 'Turn a rough idea into approved posts and a plan for next week.',
    headline: 'Plan your next post.', image: 'timra-example-carousel', caption: 'Example carousel',
    steps: [
      ['I have an idea · I need ideas', 'In one chat, share a starting point or tell your AI team about the audience, goal and offer. Pick a Reel, carousel or static post. For a static or video ad, take the same brief to <a href="#paid-social">paid social</a>.'],
      ['Choose from five concepts', 'Your strategist explains why each angle fits. Pick one or ask for changes. For “Will I lose control of my edits?”, show the editor replacing a hook in an open project.'],
      ['Faceless or on camera?', 'Faceless options include motion graphics, realistic AI footage, licensed stock footage or a mix. On camera, follow a shot list and upload your clips to the agreed folder.'],
      ['Edit → Review → Approve', '“Make the hook bolder. Cut faster in the first three seconds.” Give feedback in plain language. You approve the final cut before scheduling.'],
      ['Publish and learn', 'Pick a time or use account data. Timra schedules and publishes where agreed. If viewers save the tutorial but leave before the demo, our analyst may suggest opening with the edit.']
    ],
    more: [
      ['Research and script', 'Our trend scout and audience analyst look for hooks, objections and recurring questions across accessible Instagram, TikTok, Facebook, YouTube and Reddit posts. We show which sources informed the brief and compare views with similar recent posts from the same creator.'],
      ['Direction and checks', 'We map the hook, proof and next step to shots, B-roll or slides. The script reviewer checks pacing, claims and voice. Choose a style, share a Reel or ask us to recommend one. Try a quick screen demo or a slower, narrated walkthrough.'],
      ['Production', 'For AI scenes we test Higgsfield models against reference frames, checking light, continuity and movement. If a shot looks off, we change models, use cleared stock or animate it. For filmed scenes we guide framing and delivery and can set up a Drive folder. We check captions, sound, visuals, claims and format before approval.']
    ],
    hand: 'Open your calendar to see drafts, approvals and published posts. Use retention, saves, shares and enquiries to brief the next round. Agree on editable files, reporting and ongoing management upfront.'
  },
  {
    id: 'paid-social', short: 'Managed Meta ads', title: 'Paid Social Ad + Meta Ads Management',
    fit: 'Performance leads who want campaign support', benefit: 'Connect each ad to a landing page, budget and test plan.',
    headline: 'Find the message that brings in leads.', image: 'forma-ai-campaign-creative-review', caption: 'Concept · FORMA ad review',
    steps: [
      ['A / Save time vs B / Keep control', 'Start with your offer, audience, objections and proof. For a demo campaign, compare a time-saving hook with an editable-project walkthrough. Match the promise and booking CTA on the landing page.'],
      ['Approve the Meta test', 'Review static or video ads, audience, lead objective and spend limit together. Timra sets up, launches and monitors the campaign in Meta Ads Manager where agreed.'],
      ['Pick the next test', 'If A holds attention but B brings qualified enquiries, test another opening for B. Compare lead quality and cost per lead before changing spend.']
    ],
    more: [['Creative and reporting', 'We research the angle, produce filmed, animated, AI or licensed stock creative and check claims and placement rights before approval. With tracking in place, we report on watch time, clicks, acquisition cost or return on ad spend to guide agreed optimisations.']],
    hand: 'Keep approved files, your test plan, campaign access and the next recommendation. Editable projects and ongoing management depend on scope. <a href="/services/paid-social-ads-automation/">See the ad walkthrough</a>.'
  },
  {
    id: 'capcut-workflow', short: 'Editing system', title: 'CapCut / Adobe Premiere Pro + Canva',
    fit: 'Editors with footage and an existing brief', benefit: 'Get a finished cut and a timeline you can reopen.',
    headline: 'Keep the edit in your hands.', image: 'timra-chatgpt-capcut-reel-edit', caption: 'Timra Reel · CapCut timeline',
    steps: [
      ['Raw footage + brand rules', 'Send clips, a brief and a reference. AI assistants organise the brief and draft captions. We check import compatibility before setting up reusable templates.'],
      ['Cut the story', 'An editor shapes the opening frames, timing, B-roll and graphics in CapCut or Premiere Pro. Matching Canva covers and layouts keep the main message easy to read.'],
      ['Reopen and adapt', 'Swap the first line in the timeline, update the Canva cover and export a second version without rebuilding the edit.']
    ],
    more: [['Sound and delivery checks', 'We reduce noise where the recording allows, balance dialogue, place effects and mix cleared music under the voice. We check captions, brand rules, relinking and exports before handover.']],
    hand: 'Your shared folder holds final exports, the agreed editable project and media or relinking notes. Open linked designs in Canva. <a href="/results/#production-sample-title">See a Timra Reel</a>.'
  },
  {
    id: 'batch-ads', short: 'Batch ads', title: 'Batch Paid Social Ads',
    fit: 'Agencies testing at volume or across clients', benefit: 'Get organised ad variants ready for your media buyer.',
    headline: 'Test one change at a time.', image: 'timra-example-ad', caption: 'Example · creative matrix',
    steps: [
      ['One approved concept', 'Choose the question first. To test openings, keep the body and CTA fixed.'],
      ['H01 / B01 / CTA01', 'Tag each version by client, concept, hook, body, CTA and format. We check each batch against brand rules and send it for approval.'],
      ['Release in rounds', 'Start with the most useful comparison your budget and traffic can support. Hold the rest for follow-up tests.']
    ],
    more: [['Illustrative batch sizes', 'Try one ad with 25 hooks, one offer with 20 bodies or 20 CTAs. A 50-piece batch could combine original concepts, modular variants and resizes for one brand, or two pieces each for 25 clients with separate approvals and folders.']],
    hand: 'Your buyer gets labelled exports, a creative matrix and suggested test order. Agree on editable projects separately. For launch and monitoring, add <a href="#paid-social">Meta management</a>.'
  }
];

function book(offer) {
  const url = new URL(bookingUrl);
  if (offer) url.searchParams.set('a2', 'I’m interested in ' + offer.title + '.');
  return link(url.href, offer ? 'Discuss ' + offer.short : 'Book a strategy call', 'button primary', '↗', true);
}

function feature(o, i) {
  return `<section class="ts-feature" id="${o.id}">
    <div class="container ts-columns">
      <div class="ts-summary">
        <p class="ts-tag">0${i+1} / ${o.title}</p><h2>${o.headline}</h2>
        <figure class="ts-art">
          <img width="${[176,1000,432,220][i]}" height="${[220,1056,768,275][i]}" loading="lazy" decoding="async" src="/assets/${o.image}.webp" alt="${o.caption}">
          <figcaption><small>${o.caption}</small>
          ${[
            'Start / One brief|Pick / 5 angles|Make / Carousel|Approve → Schedule|Report / Saves + shares',
            'A · Time vs B · Control|Meta → Lead campaign|Review / Cost per lead',
            '00:00 / Raw footage|01 / Cuts + audio|02 / Editable cut',
            'Hook · Body · CTA|H01   B01   C01|H02   B01   C01|H03   B01   C01'
          ][i].split('|').map(row=>`<span>${row}</span>`).join('')}</figcaption>
        </figure>
      </div>
      <div class="ts-process">
        ${o.steps.map(([title,body],n)=>`<div class="ts-step"><small>0${n+1}</small><div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}
        <details><summary>${['How we research and produce','How we manage ads','How we finish the edit','Compare example batches'][i]}</summary>
        ${o.more.map(([label,body])=>`<p><strong>${label}.</strong> ${body}</p>`).join('')}</details>
        <h3>What you keep</h3><p>${o.hand}</p>${book(o)}
      </div>
    </div>
  </section>`;
}

export const servicesPage = {
  path: '/services/', title: 'AI Content Creation, Editing & Meta Ads for Agencies',
  heading: 'Build your agency’s AI creative team.',
  description: 'Compare Timra’s organic social management, managed Meta ads, editable video workflows and batch ad production for marketing agencies.',
  render: () => `<div class="ts">
    <header class="container ts-intro">
      <div><p class="ts-tag">Timra / Services for marketing agencies</p>
      <h1>Build your agency’s <em>AI creative team.</em></h1>
      <p>Timra turns client briefs into posts, ads and editable projects your team can run with.</p>
      ${book()} <a class="ts-down" href="#service-catalog">Compare services ↓</a></div>
      <figure aria-label="Sample creative formats" class="ts-stack">
        ${['carousel','ad','reel'].map((name,i)=>`<img width="${[176,220,180][i]}" height="${[220,275,320][i]}" src="/assets/timra-example-${name}.webp" alt="Example ${name}" fetchpriority="${i===2?'high':'auto'}">`).join('')}
        <figcaption>Sample work / Carousel · Reel · Ad</figcaption>
      </figure>
    </header>
    <nav id="service-catalog" aria-label="Compare services"><div class="container">
      ${offers.map((o,i)=>`<a href="#${o.id}"><small>0${i+1} <span>↓</span></small><strong>${o.short}</strong>${o.benefit}<b>Best for</b>${o.fit}</a>`).join('')}
    </div></nav>
    ${offers.map(feature).join('')}
    <aside class="container ts-close">
      <img src="/assets/henk-oelofse-480.webp" loading="lazy" width="480" height="480" alt="Henk Oelofse">
      <div><p class="ts-tag">Henk Oelofse / Founder and paid social editor</p>
      <h2>Bring one client brief.</h2><p>Henk builds Timra’s AI workflows around the tools your agency uses. You choose the direction, review the work and approve what goes live.</p>
      <p>No AI slop. No back-and-forth prompting.</p>
      ${link(bookingUrl,'Book a call to choose a service','button primary','↗',true)}</div>
    </aside>
    <script src="/assets/services-studio.js" defer></script>
  </div>`,
};

const paidSocial = { title: 'Paid Social Ads Automation' };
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
