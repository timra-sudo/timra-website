import { esc, formatList, intro, link } from './html.mjs';
import { capabilityCards, deliverySection } from './positioning.mjs';

const blueprintPath = '/learn/ai-video-editing-blueprint/';
const guideTitle = 'AI Video Editing Guide';
const guideDeliveryPath = blueprintPath + 'download/';
const guidePrice = 'US$15';
const guideRegularPrice = 'US$50';
const guideCheckout = 'https://www.paypal.com/ncp/payment/VJFCQRDTJZFSQ';
const deliveryEmail = 'info@ninetydays.space';
const deliveryRequest = 'mailto:' + deliveryEmail + '?' + new URLSearchParams({
  subject: 'AI Video Editing Guide order',
  body: 'Hi Timra, please send my AI Video Editing Guide.\n\nPayPal transaction ID: ',
}).toString().replaceAll('+', '%20');

function guideCover() {
  return `<div class="blueprint-cover"><img src="/assets/timra-ai-video-editing-guide.webp"
    width="560" height="700" decoding="async" alt="Timra AI Video Editing Guide book cover"></div>`;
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
  ['Operations', 'Gather task updates across spreadsheets and inboxes. A shared dashboard can flag overdue work and show who owns each handoff.'],
  ['Sales and customer service', 'Sort new enquiries, prepare an approved reply and send ambiguous requests to the right person.'],
  ['Finance', 'Collect recurring reporting inputs and flag missing numbers for review before the report goes out.'],
  ['Marketing', 'Use a shared brief for scripts and assets, then route drafts to a reviewer before publishing.'],
];

const blueprintPreview = [
  'Write a reusable brief with your audience, style, deliverables and approval rules.',
  'Label the clips you have permission to use and record the original audio and timing.',
  'Build or review a first cut, then check dialogue continuity before polishing the visuals.',
  'Review captions, colour, sound, motion graphics and the exported file on a phone.',
];

export const offerPages = [
  {
    path: '/custom/', title: 'Custom AI Solutions and Workflow Automation', heading: 'Custom AI systems for your team',
    description: 'Have Timra scope, configure and test a custom build with specialised AI agents, intelligent tools or connected automation.',
    intro: 'Timra handles the technical build, from one AI agent to a system of agents, tools and workflows built around how your team works.',
    service: true,
    render: (page) => `${intro(page, 'Timra Custom')}
      <section class="section"><div class="container"><div class="section-head"><h2>What we build</h2></div>${capabilityCards()}</div></section>
      ${deliverySection()}
      ${section(`<h2>Where this can help</h2><p>These are examples of possible builds. Scope and outcomes depend on your process and tools.</p>
        ${questions(departmentExamples)}`)}
      ${section(`<h2>Start with one workflow</h2><p>Use the free audit to identify a sensible starting point. The 7-Day Workflow Fix Sprint is available for suitable single-workflow scopes. Larger systems get a custom quote.</p>
        <div class="actions">${link('/contact/', 'Explore the free workflow audit', 'button primary')}${link('/services/workflow-fix-sprint/', 'See sprint scope and pricing')}</div>`)}`,
  },
  {
    path: '/learn/', title: 'Practical AI Automation Guides', heading: 'Timra Learn',
    description: 'Explore practical AI guides for building reusable workflows, including Timra’s AI Video Editing Guide for ChatGPT Codex, Claude Code and CapCut.',
    intro: 'Build a repeatable workflow with instructions you can put to work on your own projects.',
    render: (page) => `${intro(page)}
      <section class="section"><div class="container detail-grid">
        <div class="prose">
          <h2>${guideTitle}</h2>
          <p>Set up an AI-assisted edit with your own colours, fonts, caption style and brand rules. Follow the walkthrough from a short practice clip to a reviewed export.</p>
          <p><del>${guideRegularPrice}</del> <strong>${guidePrice}</strong> · 21-page digital PDF</p>
          ${link(blueprintPath, 'View the guide', 'button primary')}
        </div>
        <a href="${blueprintPath}" aria-label="View the AI Video Editing Guide">${guideCover()}</a>
      </div></section>
      ${section(`<h2>Free workflow guides</h2><p>Start with a practical guide to follow-ups, invoice reminders or deciding what to automate first.</p>${link('/insights/', 'Browse free guides')}`)}`,
  },
  {
    path: '/systems/', title: 'Ready-Made AI Workflow Templates and Systems', heading: 'Timra Systems',
    description: 'Explore the Timra Systems approach to reusable business workflows and download the free Owner Hours Audit worksheet.',
    intro: 'Start with a repeatable setup you can configure around your team’s tools and review steps.',
    render: (page) => `${intro(page)}
      ${section(`<h2>Start with the Owner Hours Audit</h2><p>Use the free worksheet to compare the admin time your recurring tasks take and choose one worth fixing.</p>
        ${link('/resources/owner-hours-audit/', 'Get the free worksheet', 'button primary')}`)}
      ${section(`<h2>Ready-made systems are in development</h2><p>Timra is preparing reusable systems for work such as tracking tasks, coordinating handoffs and producing recurring reports. If you need a system built around your team now, explore a custom build.</p>
        ${link('/custom/', 'Explore custom systems')}`)}`,
  },
  {
    path: '/results/', title: 'Workflow Demonstrations and Test Results', heading: 'See how Timra workflows work',
    description: 'Explore Timra’s short-form content workflow and the method behind its AI workflow tests and Scoreboard.',
    intro: 'See a workflow Timra uses and learn how we measure the time, cost and review involved in running a system.',
    render: (page) => `${intro(page)}
      ${section(`<h2>One workflow for short-form content</h2><p>Timra uses a shared brief to coordinate drafts, review and export across Reels, covers, Stories and carousels. The demonstration includes an illustrative time-saving calculation.</p>
        ${link('/#content-system', 'See the content workflow', 'button primary')}`)}
      ${section(`<h2>How we measure results</h2><p>We record manual effort, setup, human review, exceptions and software cost. The Scoreboard will publish dated receipts once tests are measured and approved for release.</p>
        <div class="actions">${link('/method/', 'Read the test method')}${link('/scoreboard/', 'Visit the Scoreboard')}</div>`)}`,
  },
  {
    path: blueprintPath, title: 'AI Video Editing Guide for CapCut, Codex and Claude Code', heading: guideTitle,
    description: 'A US$15 Windows-first PDF guide for building a branded AI-assisted editing workflow with ChatGPT Codex or Claude Code and CapCut.',
    intro: 'Connect your tools and follow a step-by-step practice edit using your own colours, typography, captions and brand rules.',
    crumbs: [['Timra Learn', '/learn/']],
    render: (page) => `${intro(page, 'Digital guide')}
      <section class="section"><div class="container detail-grid">
        <div class="prose"><h2>Build your first branded edit</h2>
          <p>A Windows-first walkthrough for creators and small teams that edit short-form video. Start with a short practice clip and set up a reusable brief for your brand and approval process.</p>
          <h2>Preview the workflow</h2>${formatList(blueprintPreview, 'ol')}
          <a class="button outline" href="/assets/timra-editing-brief.txt" download>Download the sample editing brief</a>
          <h2>Tools and requirements</h2><p>Start with ChatGPT Codex and CapCut or follow the experimental Claude Code route. The guide also covers optional tools for motion graphics, B-roll and design, including Remotion, Higgsfield, Canva and Photoshop.</p>
          ${questions([
            ['Can I use my own branding?', 'Yes. The onboarding exercises collect brand colours, fonts, preferred keywords, captions and editing preferences. Use those settings throughout the practice edit.'],
            ['Do I need every app?', 'Start with one AI assistant, CapCut and a short clip you can edit. Add optional tools as needed. Software access, subscriptions and credits may cost extra.'],
            ['What version will I receive?', 'This is the 21-page working edition. It documents the setup routes. Clean-machine validation is pending.'],
            ['How do I get my PDF?', 'After paying, email your PayPal transaction ID to ' + deliveryEmail + '. Timra sends the PDF after verifying payment.'],
          ])}
        </div>
        <aside class="side-panel" aria-label="Buy the AI Video Editing Guide">
          ${guideCover()}
          <p class="small">Regular price <del>${guideRegularPrice}</del></p>
          <p class="price mono">${guidePrice}</p><p>One-time payment · 21-page digital PDF</p>
          <div class="actions">${link(guideCheckout, 'Buy with PayPal', 'button primary')}</div>
          <p class="small">After payment, send your PayPal transaction ID so Timra can verify the order and email your PDF.</p>
          ${link(guideDeliveryPath, 'Already paid? Request your guide')}
        </aside>
      </div></section>`,
  },
  {
    path: guideDeliveryPath, title: 'Get Your AI Video Editing Guide', heading: 'Get your AI Video Editing Guide',
    description: 'Request delivery of the Timra AI Video Editing Guide after completing your PayPal purchase.',
    intro: 'Have your PayPal receipt ready. Timra sends your PDF by email after checking the payment.',
    noindex: true, crumbs: [['Timra Learn', '/learn/'], [guideTitle, blueprintPath]], crumbLabel: 'Delivery',
    render: (page) => `${intro(page, 'Order delivery')}
      ${section(`<h2>Request your PDF</h2>
        <ol><li>Find the transaction ID on your PayPal receipt.</li>
        <li>Email that ID to Timra from the address where you want to receive the guide.</li>
        <li>Timra verifies the payment and emails the PDF to you.</li></ol>
        <div class="actions">${link(deliveryRequest, 'Email my transaction ID', 'button primary')}</div>
        <p>If the button doesn’t open your email app, write to <a href="mailto:${deliveryEmail}">${deliveryEmail}</a>.</p>
        ${link(blueprintPath, 'Back to the guide')}`)}`,
  },
];
