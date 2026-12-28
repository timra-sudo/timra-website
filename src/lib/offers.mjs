import { bookingLink, endCta, esc, intro, link } from './html.mjs';
import { productionBenchmark, productionHeadline, productionResponsibilities } from './production-results.mjs';
import { capabilityCards, deliverySection } from './positioning.mjs';

const blueprintPath = '/learn/ai-video-editing-blueprint/';
const guideTitle = 'AI Video Editing Guide';
const guideDeliveryPath = blueprintPath + 'download/';
const guidePrice = 15;
const guideCurrency = 'USD';
const guideCoverPath = '/assets/timra-ai-video-editing-guide.webp';
const guideRegularPrice = 'US$50';
function guideCover(priority = false) {
  return `<div class="blueprint-cover"><img src="${guideCoverPath}"
    width="560" height="700" decoding="async" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} alt="Timra AI Video Editing Guide book cover"></div>`;
}

const pathways = [
  ['/custom/', 'Timra Custom', 'Have it built for you', 'Get a system built around the work your team already does.', 'Explore custom AI solutions'],
  ['/learn/', 'Timra Learn', 'Build it yourself', 'Use a step-by-step guide to set up a workflow you can reuse.', 'Explore guides'],
  ['/systems/', 'Timra Systems', 'Start with a ready-made system', 'See how reusable templates and workflows fit your team.', 'Explore ready-made systems'],
];

export function pathwayCards() {
  return `<div class="cards">${pathways.map(([path, name, title, copy, action]) => `
    <article class="service-card">
      <p class="tag mono">${name}</p>
      <h3><a href="${path}">${title}</a></h3>
      <p>${copy}</p>
      ${link(path, action)}
    </article>`).join('')}</div>`;
}

function section(content) {
  return `<section class="section"><div class="container"><div class="prose">${content}</div></div></section>`;
}

function questions(items) {
  return `<div class="faq">${items.map(([title, answer]) =>
    `<details><summary>${esc(title)}</summary><p>${esc(answer)}</p></details>`).join('')}</div>`;
}

const departmentExamples = [
  ['Operations', 'See who owns each task and what’s overdue in one dashboard.'],
  ['Sales and customer service', 'Sort enquiries, draft replies and route tricky requests.'],
  ['Finance', 'Gather figures and flag gaps before sending a report.'],
  ['Marketing', 'Use one brief to draft scripts and assets for approval.'],
];

export const offerPages = [
  {
    path: '/custom/', title: 'Custom AI Solutions and Workflow Automation', heading: 'Custom AI systems for your team',
    description: 'Have Timra scope, configure and test a custom build with specialised AI agents, intelligent tools or connected automation.',
    intro: 'We build and test AI agents, tools and workflows for the work your team repeats.',
    service: true,
    render: (page) => `${intro(page, 'Timra Custom')}
      <section class="section"><div class="container"><div class="section-head"><h2>What we build</h2></div>${capabilityCards()}</div></section>
      ${deliverySection()}
      ${section(`<h2>Where this can help</h2>
        ${questions(departmentExamples)}`)}
      ${section(`<h2>Start with one workflow</h2><p>Use the free audit to choose a first task. Book the sprint for one eligible workflow or request a quote for a larger build.</p>
        <div class="actions">${bookingLink('Explore the free workflow audit', 'button primary')}${link('/services/workflow-fix-sprint/', 'See sprint scope and pricing')}</div>`)}`,
  },
  {
    path: '/learn/', title: 'Practical AI Automation Guides', heading: 'Timra Learn',
    description: 'Explore practical AI guides for building reusable workflows, including Timra’s AI Video Editing Guide for ChatGPT Codex, Claude Code and CapCut.',
    intro: 'Build an AI editing workflow, or start with a free guide to your first automation.',
    render: (page) => `${intro(page)}
      <section class="section"><div class="container detail-grid">
        <div class="prose">
          <h2>${guideTitle}</h2>
          <p>Take a practice clip from first cut to export using your brand’s colours, fonts and captions.</p>
          <p><del>${guideRegularPrice}</del> <strong>US$${guidePrice}</strong> · 21-page digital PDF</p>
          ${link(blueprintPath, 'View the guide', 'button primary')}
        </div>
        <a href="${blueprintPath}" aria-label="View the AI Video Editing Guide">${guideCover()}</a>
      </div></section>
      ${section(`<h2>Free resources</h2><div class="actions">${link('/insights/', 'Browse free guides')}${link('/systems/', 'Explore workflow templates')}</div>`)}`,
  },
  {
    path: '/systems/', title: 'Ready-Made AI Workflow Templates and Systems', heading: 'Timra Systems',
    description: 'Explore the Timra Systems approach to reusable business workflows and download the free Owner Hours Audit worksheet.',
    intro: 'Find a repeatable setup your team can make its own.',
    render: (page) => `${intro(page)}
      ${section(`<h2>Start with the Owner Hours Audit</h2><p>Compare repeat tasks and see where your team spends the most time.</p>
        ${link('/resources/owner-hours-audit/', 'Get the free worksheet', 'button primary')}`)}
      ${section(`<h2>Ready-made systems are in development</h2><p>We’re building templates for tasks, handoffs and reports. For a tailored setup, explore custom systems.</p>
        ${link('/custom/', 'Explore custom systems')}`)}`,
  },
  {
    path: '/results/', title: 'AI Content Production Results for Marketing Agencies', heading: productionHeadline,
    description: 'See Timra’s founder-tested 50+ creatives in eight hours, a finished editing example and how we build AI workflows for agencies.',
    crumbs: [],
    render: () => `${productionBenchmark()}
      <section class="section" aria-labelledby="production-sample-title"><div class="container production-sample">
        <div class="prose">
          <p class="eyebrow"><i></i>Finished Timra work</p>
          <h2 id="production-sample-title">From a short brief to a finished Reel.</h2>
          <p>See the brief that shaped this Timra Reel and the CapCut timeline used to finish it.</p>
          ${link('/#campaign-system', 'See the FORMA concept workflow')}
        </div>
        <figure>
          <img src="/assets/timra-chatgpt-capcut-reel-edit.webp" width="432" height="768" loading="lazy" decoding="async" alt="Frame from Timra’s finished Reel showing the CapCut editing timeline with captions">
          <figcaption>Frame from Timra’s ChatGPT-to-CapCut Reel</figcaption>
        </figure>
      </div></section>
      ${section(`<h2>Give every creative a reason to exist.</h2>
        <p>We build your AI agents and skills around your brand, your offer and what makes people buy. They use competitor research and proven ad examples to find angles worth testing.</p>
        <p>Each draft gets a clear hook, message and next step. Your editor checks the brand fit, pacing, cuts and captions before launch.</p>`)}
      ${productionResponsibilities()}
      ${section(`<h2>How we test your workflow</h2><p>We agree what counts as finished, then track editor time, revisions and costs on a real brief.</p>
        <div class="actions">${link('/method/', 'Read the test method')}${link('/services/creative-automation/', 'See how Timra builds an agency workflow')}${link('/insights/automate-paid-social-ad-variations/', 'Read the paid social ad variation workflow')}</div>`)}
      ${endCta('Scale your content. Give your editors room to do their best work.', '/pricing/', 'Compare packages')}
      <script src="/assets/creative-workflow.js?v=production-proof" defer></script>`,
  },
  {
    path: blueprintPath, title: 'AI Video Editing Guide for CapCut, Codex and Claude Code', heading: guideTitle,
    description: 'A US$15 Windows-first PDF guide for building a branded AI-assisted editing workflow with ChatGPT Codex or Claude Code and CapCut.',
    crumbs: [['Timra Learn', '/learn/']],
    social: ['guide', 'Timra AI Video Editing Guide book cover'],
    product: { price: guidePrice, currency: guideCurrency, image: guideCoverPath, sku: 'timra-editing-guide', availability: 'https://schema.org/OnlineOnly' },
    render: (page) => `<section class="section guide-store" aria-labelledby="guide-title">
      <div class="container guide-product">
        ${guideCover(true)}
        <div class="prose">
          <h1 id="guide-title">${esc(page.heading)}</h1>
          <p>Set up AI-assisted short-form editing in CapCut with Codex or Claude Code.</p>
          <p class="guide-price"><del aria-label="Regular price ${guideRegularPrice}">${guideRegularPrice}</del> <strong>US$${guidePrice}</strong></p>
          <p class="small">21-page PDF for Windows. Download after checkout.</p>
          <form class="guide-payment" method="post" action="/api/guide/start">
            <button type="submit" class="button primary">Buy now</button>
          </form>
          <a class="text-link" href="/assets/timra-editing-brief.txt" download>Download the free sample brief</a>
        </div>
      </div></section>`,
  },
  {
    path: guideDeliveryPath, title: 'Download Your AI Video Editing Guide', heading: 'Download your AI Video Editing Guide',
    description: 'Download the Timra AI Video Editing Guide after your checkout is verified.',
    intro: 'Use the same browser you used for checkout.',
    noindex: true, crumbs: [['Timra Learn', '/learn/'], [guideTitle, blueprintPath]], crumbLabel: 'Download',
    render: (page) => `${intro(page, 'Digital download')}
      ${section(`<div class="actions"><form action="/api/guide/file"><button type="submit" class="button primary">Download PDF ↓</button></form>
        ${link(blueprintPath, 'Back to the guide')}</div>
        <p class="small">Need help with an order? ${link('/contact/', 'Contact Timra')}</p>`)}`,
  },
];
