import { bookingUrl, packageBookingUrls } from './booking.mjs';
import { esc, icon, link } from './html.mjs';

export const paidSocialPath = '/services/paid-social-ads-automation/';
const adGuide = '/insights/automate-paid-social-ad-variations/';
function enquire(service, className = 'text-link') {
  const url = new URL(packageBookingUrls[service.packageId] ?? bookingUrl);
  url.searchParams.set('a2', 'I’m interested in ' + service.title + '.');
  return `<a class="${className}" href="${esc(url.href)}" target="_blank" rel="noopener">Discuss My Project<span class="sr-only"> about ${esc(service.title)}</span>${icon()}</a>`;
}

const offers = [
  {
    id: 'content-production', short: 'Organic content', title: 'Organic Content Creation + Social Media Management',
    fit: 'Agencies managing social media', benefit: 'Automate the path from content ideas to published posts.',
    headline: 'From idea to published content.', image: 'timra-example-carousel', caption: 'Organic content production',
    build: 'We build an AI workflow that researches, writes, creates and helps manage your social content in one place.',
    steps: [
      ['Bring your idea or find a winning one', 'Share your idea in Claude or ask for new ones. Your AI team researches your audience, goals and what is working in your niche. Choose from five concepts.'],
      ['Choose your content format', 'Choose your format in Claude before your AI team starts writing.'],
      ['Write for your format', 'Create a strong hook and retention-focused video script, a slide-by-slide carousel or punchy copy for a static post.'],
      ['Create your content', 'Produce the video, design the carousel or create a single-image post in your brand’s style.'],
      ['Review and approve', 'Review drafts in Claude. Ask for changes in your own way. Your team checks the content and brand fit before anything goes live.'],
      ['Publish and improve', 'Schedule approved posts in Buffer where supported, using connected accounts. Check how they perform and use the results to plan your next posts.']
    ],
    more: [
      ['Research', 'Find strong hooks, questions and trends across accessible Instagram, TikTok, Facebook, YouTube and Reddit content. Use real performance data where available.'],
      ['Your style', 'Share a reference or choose a style. Get writing and visual direction tailored to your format and brand. For video, Timra can set up footage uploads and use Higgsfield to create and review AI footage.']
    ],
    hand: 'Your AI content team, calendar, approved posts and reporting. Keep editable files and add publishing or ongoing management to your workflow as needed.'
  },
  {
    id: 'paid-social', short: 'Managed Meta ads', title: 'Paid Social Ad + Meta Ads Management',
    fit: 'Agencies running Facebook and Instagram ads', benefit: 'Automate ad creation and connect it to campaign management.',
    headline: 'Create, launch and improve your ads.', image: 'forma-ai-campaign-creative-review', caption: 'FORMA · Concept workflow',
    build: 'We build a workflow to create video and image ads, manage Meta campaigns and guide your next test.',
    steps: [
      ['Create ads that speak to your buyers', 'Share your offer and audience in Claude. Your AI team researches what matters to them, writes strong hooks and creates ads with different messages.'],
      ['Launch your campaigns', 'Approve the ads and set your budget. With approved access, the agents can help set up, launch and manage your Facebook and Instagram campaigns in Meta Ads Manager.'],
      ['See what is working', 'Track clicks, enquiries and cost per lead in Meta Ads Manager. Share results in Google Sheets where agreed and use them to improve your next ads.']
    ],
    more: [['More control', 'Agree on your campaign goals, reporting and management scope upfront. You control the budget and approve what goes live.']],
    hand: 'A repeatable ad creation and campaign workflow, approved ad files and a clear plan for what to test next. <a href="/services/paid-social-ads-automation/">Explore the paid social workflow</a>.'
  },
  {
    id: 'capcut-workflow', short: 'Editing system', title: 'CapCut / Adobe Premiere Pro + Canva',
    fit: 'Editors with footage and instructions', benefit: 'Automate repetitive editing and design tasks.',
    headline: 'Get from raw footage to finished content.', image: 'timra-chatgpt-capcut-reel-edit', caption: 'Timra Reel · CapCut timeline',
    build: 'We build an editing workflow around your team’s tools so you can spend less time on repeat tasks and more time on the edit.',
    steps: [
      ['Upload your footage', 'Upload clips to Google Drive and share brand rules in Claude. Your AI assistants prepare the script, captions and editing direction.'],
      ['Edit and design', 'Use CapCut or Premiere Pro for video and Canva for covers and graphics. Add reusable templates, captions, B-roll and sound design around your editing process.'],
      ['Review and export', 'Check the finished edit, clean up dialogue where possible and export in the formats you need. Reopen your project to make changes.']
    ],
    more: [['Built for your tools', 'Timra checks which parts can be automated and which still need an editor. We set up templates, supported imports and exports, and quality checks around your workflow.']],
    hand: 'Your editing workflow, final exports, agreed editable timelines and Canva designs. <a href="/results/#production-sample-title">See Timra’s editing work</a>.'
  },
  {
    id: 'batch-ads', short: 'Batch ads', title: 'Batch Paid Social Ads',
    fit: 'Agencies producing ads for one or many clients', benefit: 'Automate the creation of multiple ads at once.',
    headline: 'Create more ads from one idea.', image: 'timra-example-ad', caption: 'Ad production',
    build: 'We build a system that takes your instructions and creates batches of video or image ads, ready for your team to review and test.',
    steps: [
      ['Tell your AI team what to create', 'Tell Claude the client, offer, format and number of ads you need. Start with a new idea or an existing ad.'],
      ['Make many versions', 'Change the opening line, the main message or the call to action. Keep the rest of the ad the same to see which change works best.'],
      ['Review, export and test', 'Check each ad against the right brand rules. Save approved ads in Google Drive and track versions in Sheets, ready for your media buyer.']
    ],
    more: [['Choose your batch', 'Need 25 new hooks for one ad, or two new ads for each of 25 clients? Agree on the volume and mix of new ads and versions before production.']],
    hand: 'Your own batch production workflow, organised ad files and a suggested test order. Add <a href="#paid-social">Meta Ads management</a> if you also need help running the ads.'
  }
];

const organicFormats = [
  {
    id: 'video', tools: ['capcut','premiere','higgsfield','remotion','elevenlabs'], label: 'Short-form organic video', detail: 'Reel or short',
    writing: ['Write a script people want to finish', 'Research hooks that are working now. Write a compelling opening, build curiosity and give viewers a reason to watch right up to the end.'],
    production: ['Produce your short-form video', 'Film yourself or go faceless with motion graphics, realistic AI footage, licensed stock or a mix. The agents edit for pacing, captions and sound.']
  },
  {
    id: 'carousel', tools: ['canva','photoshop'], label: 'Carousel', detail: 'Swipeable slides',
    writing: ['Write a story worth swiping through', 'Start with a strong cover hook, write clear copy for each slide and build toward a takeaway or call to action.'],
    production: ['Design your carousel', 'Turn the slide-by-slide copy into branded layouts and visuals. Check the reading order and mobile legibility before review.']
  },
  {
    id: 'static', tools: ['canva','photoshop'], label: 'Static post', detail: 'Single image',
    writing: ['Write a headline that grabs attention', 'Create a clear headline, short on-image copy and a caption with a natural next step.'],
    production: ['Design your static post', 'Create one branded image with a clear focal point, readable text and the correct platform dimensions.']
  }
];

// Display the tools involved in each step, according to the selected production path.
const toolNames = {
  claude: 'Claude', codex: 'ChatGPT / Codex', buffer: 'Buffer', drive: 'Google Drive',
  sheets: 'Google Sheets', capcut: 'CapCut', premiere: 'Premiere Pro', canva: 'Canva',
  higgsfield: 'Higgsfield', remotion: 'Remotion', photoshop: 'Photoshop',
  elevenlabs: 'ElevenLabs', meta: 'Meta Ads Manager', instagram: 'Instagram', facebook: 'Facebook'
};
const workflowTools = [
  [
    ['claude','instagram','facebook'], ['claude'], ['claude'], [], ['claude','drive'], ['buffer','instagram','facebook']
  ],
  [
    ['claude','canva','capcut','higgsfield'], ['meta','facebook','instagram'], ['meta','sheets']
  ],
  [
    ['drive','claude'], ['capcut','premiere','canva','remotion'], ['capcut','premiere','drive']
  ],
  [
    ['claude','codex'], ['codex','remotion','capcut','canva'], ['drive','sheets']
  ]
];

function toolList(ids, format = '') {
  if (!ids.length) return '';
  return `<ul class="ts-tools" aria-label="Tools for this step"${format ? ` data-tool-format="${esc(format)}"${format !== 'video' ? ' hidden' : ''}` : ''}>
    ${ids.map(id => `<li><span class="ts-tool-mark" data-tool="${id}" aria-hidden="true"></span><span>${esc(toolNames[id])}</span></li>`).join('')}
  </ul>`;
}

function stepTools(i, n) {
  if (i === 0 && n === 3) return organicFormats.map(f => toolList(f.tools, f.id)).join('');
  return toolList(workflowTools[i][n]);
}

function formatChoices() {
  return `<fieldset class="ts-format-picker" disabled>
    <legend class="sr-only">Choose the type of organic content</legend>
    ${organicFormats.map(format => `<label class="ts-format-choice">
      <input type="radio" name="organic-format" value="${format.id}" data-writing-title="${esc(format.writing[0])}" data-writing-body="${esc(format.writing[1])}" data-production-title="${esc(format.production[0])}" data-production-body="${esc(format.production[1])}"${format.id === 'video' ? ' checked' : ''}>
      <strong>${format.label}</strong><span>${format.detail}</span>
    </label>`).join('')}
    <span class="ts-format-status sr-only" role="status"></span>
  </fieldset>`;
}

// Small visual diagrams show what each reusable workflow does.
function selectorGraphic(i) {
  const mark = id => `<span class="ts-nav-brand"><span class="ts-tool-mark" data-tool="${id}"></span></span>`;
  const wire = '<span class="ts-nav-wire"><i></i></span>';
  return `<div class="ts-selector-art ts-selector-art--${i}" aria-hidden="true"><div class="ts-nav-diagram">
    ${[
      `${mark('claude')}${wire}<span class="ts-nav-posts"><i></i><i></i><i></i></span>`,
      `<span class="ts-nav-adpair"><i></i><i></i></span>${wire}${mark('meta')}`,
      `${mark('capcut')}<span class="ts-nav-timeline"><i></i><i></i><i></i><b></b></span>`,
      `<span class="ts-nav-source"><i></i></span>${wire}<span class="ts-nav-batch">${Array.from({length:6},()=>'<i></i>').join('')}</span>`
    ][i]}
    </div></div>`;
}

function book(offer) {
  const url = new URL(bookingUrl);
  if (offer) url.searchParams.set('a2', 'I’m interested in ' + offer.title + '.');
  return link(url.href, offer ? ({'content-production':'Discuss My Organic Content','paid-social':'Discuss My Meta Ads','capcut-workflow':'Discuss My Editing System','batch-ads':'Discuss My Batch Ads'}[offer.id]) : 'Book My Strategy Call', 'button primary', '↗', true);
}

function feature(o, i) {
  return `<section class="ts-feature" id="${o.id}">
    <div class="container ts-columns">
      <div class="ts-summary">
        <p class="ts-tag">Workflow 0${i+1} / ${o.title}</p><h2>${o.headline}</h2>
        <p class="ts-build">${o.build}</p>
        <figure class="ts-art">
          ${i === 0 ? `<div class="ts-organic-media">
            <img width="176" height="220" loading="lazy" decoding="async" src="/assets/${o.image}.webp" alt="Carousel design">
            <img width="180" height="320" loading="lazy" decoding="async" src="/assets/timra-example-reel.webp" alt="Short-form organic video">
          </div>` : `<img width="${[176,1000,432,220][i]}" height="${[220,1056,768,275][i]}" loading="lazy" decoding="async" src="/assets/${o.image}.webp" alt="${o.caption}">`}
          <figcaption><small>${o.caption}</small>
          ${[
            'Idea + research|Choose format|Write content|Create content|Review + approve|Publish + improve',
            'Create ads|Launch in Meta|Track + improve',
            'Upload footage|Edit + design|Review + export',
            'Choose what to create|Create ad versions|Approve + export'
          ][i].split('|').map(row=>`<span>${row}</span>`).join('')}</figcaption>
        </figure>
      </div>
      <div class="ts-process">
        <ol class="ts-flow" aria-label="${esc(o.title)} workflow">
          ${o.steps.map(([title,body],n)=>`<li class="ts-node">${i === 0 && n === 0 ? `
            <div class="ts-branches">
              <div><strong>I have an idea</strong><span>Refine it</span></div>
              <div><strong>I need ideas</strong><span>Find new angles</span></div>
            </div>
            <div class="ts-merge" aria-hidden="true"></div>` : ''}
            <div class="ts-step"${i === 0 && n === 2 ? ' data-format-stage="writing"' : i === 0 && n === 3 ? ' data-format-stage="production"' : ''}><small aria-hidden="true">0${n+1}</small><div><h3>${title}</h3><p>${body}</p></div>${stepTools(i,n)}${i === 0 && n === 1 ? formatChoices() : ''}</div>
            ${n < o.steps.length-1 ? '<div class="ts-connector" aria-hidden="true"></div>' : ''}
          </li>`).join('')}
        </ol>
        <details><summary>${['How we research and produce','How we manage ads','How we finish the edit','Choose your batch size'][i]}</summary>
        ${o.more.map(([label,body])=>`<p><strong>${label}.</strong> ${body}</p>`).join('')}</details>
        <details><summary>What you keep</summary><p>${o.hand}</p></details>${book(o)}
      </div>
    </div>
  </section>`;
}

export const servicesPage = {
  path: '/services/', title: 'AI Content Creation, Editing & Meta Ads for Agencies',
  heading: 'Build your own AI content team.',
  description: 'Build and connect custom AI workflows for organic content, Meta ads, video editing and batch ad production with Timra.',
  render: () => `<div class="ts">
    <header class="container ts-intro">
      <div><p class="ts-tag">Timra / Services for marketing agencies</p>
      <h1>Build your own <em>AI content team.</em></h1>
      <p>Choose from four AI workflows built for you.</p>
      <ul class="ts-hero-checks">
        <li><span aria-hidden="true">✓</span>No AI slop.</li>
        <li><span aria-hidden="true">✓</span>No back-and-forth prompting.</li>
      </ul>
      ${book()} <a class="ts-down" href="#service-catalog">Explore workflows ↓</a></div>
      <figure aria-label="Content formats" class="ts-stack">
        ${['carousel','ad','reel'].map((name,i)=>`<img width="${[176,220,180][i]}" height="${[220,275,320][i]}" src="/assets/timra-example-${name}.webp" alt="${name === 'carousel' ? 'Carousel design' : name === 'ad' ? 'Video ad' : 'Short-form Reel'}" fetchpriority="${i===2?'high':'auto'}">`).join('')}
        <figcaption>Format references · Carousel · Reel · Ad</figcaption>
      </figure>
    </header>
    <nav id="service-catalog" aria-label="Choose an automation workflow"><div class="container">
      ${offers.map((o,i)=>`<a class="ts-selector-card" href="#${o.id}">
        <small>Workflow 0${i+1} <span class="ts-selector-arrow" aria-hidden="true">↓</span></small>
        ${selectorGraphic(i)}
        <strong>${o.short}</strong><span class="ts-selector-benefit">${o.benefit}</span>
        <span class="ts-selector-fit"><b>Best for</b>${o.fit}</span>
      </a>`).join('')}
    </div></nav>
    ${offers.map(feature).join('')}
    <aside class="container ts-close">
      <img src="/assets/henk-oelofse-480.webp" loading="lazy" width="480" height="480" alt="Henk Oelofse">
      <div><p class="ts-tag">Henk Oelofse / Founder and paid social editor</p>
      <h2>Bring one client idea.</h2>
      <p>We connect the agents, tools and checks for you. You get a workflow built for your business, with a clear handover.</p>
      ${link(bookingUrl,'Book My Strategy Call','button primary','↗',true)}</div>
    </aside>
    <script src="/assets/services-studio.js?v=workflow-selector-1" defer></script>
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
