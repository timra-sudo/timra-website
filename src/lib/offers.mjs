import { esc, formatList, intro, link } from './html.mjs';

const blueprintPath = '/learn/ai-video-editing-blueprint/';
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
    description: 'Timra builds custom AI workflows, business dashboards and reusable agents for operations, reporting and service teams.',
    intro: 'Bring a process your team repeats. Timra maps it, builds around your existing tools, tests the exceptions and hands it over with clear operating instructions.',
    service: true,
    render: (page) => `${intro(page, 'Timra Custom')}
      ${section(`<h2>What we build</h2>
        <h3>Business operating systems</h3><p>Run a process from one shared place using task ownership, dashboards, reporting and operating notes.</p>
        <h3>Workflow automation</h3><p>Connect routine steps such as lead follow-up, invoice reminders and client onboarding. Keep approvals with the people responsible for them.</p>
        <h3>Custom AI agents and assistants</h3><p>Give your team reusable instructions and review rules for work such as preparing a report or producing a first draft.</p>
        ${link('/services/', 'Explore specific workflows')}`)}
      ${section(`<h2>Where this can help</h2><p>These are examples of possible builds. Scope and outcomes depend on your process and tools.</p>
        ${questions(departmentExamples)}`)}
      ${section(`<h2>Start with one workflow</h2><p>Use the free audit to identify a sensible starting point. The 7-Day Workflow Fix Sprint is available for suitable single-workflow scopes. Larger systems get a custom quote.</p>
        <div class="actions">${link('/contact/', 'Explore the free workflow audit', 'button primary')}${link('/services/workflow-fix-sprint/', 'See sprint scope and pricing')}</div>`)}`,
  },
  {
    path: '/learn/', title: 'Practical AI Automation Guides', heading: 'Timra Learn',
    description: 'Explore practical AI guides for building reusable workflows, including Timra’s upcoming AI Video Editing Blueprint.',
    intro: 'Build a repeatable workflow with instructions you can put to work on your own projects.',
    render: (page) => `${intro(page)}
      ${section(`<h2>AI Video Editing Blueprint</h2><p>Learn to turn footage, brand rules and a brief into an editable first cut with a repeatable review process. The guide is in development.</p>
        ${link(blueprintPath, 'Preview the $15 Blueprint', 'button primary')}`)}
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
    path: blueprintPath, title: 'AI Video Editing Blueprint for CapCut and Codex', heading: 'AI Video Editing Blueprint',
    description: 'Preview Timra’s forthcoming $15 guide to planning, editing and reviewing short-form video with AI-assisted workflows.',
    intro: 'Build a repeatable editing workflow that carries your brand, pacing and caption rules from the brief through to the final export.',
    crumbs: [['Timra Learn', '/learn/']],
    render: (page) => `${intro(page, 'Guide in development')}
      <section class="section"><div class="container detail-grid">
        <div class="prose"><h2>From footage to an editable first cut</h2>
          <p>For creators and small teams who edit short-form video regularly. The guide focuses on building a reusable process for cuts, captions, overlays, colour, sound and review.</p>
          <h2>Preview the workflow</h2>${formatList(blueprintPreview, 'ol')}
          <a class="button primary" href="/assets/timra-editing-brief.txt" download>Download the sample editing brief</a>
          <h2>Tools and requirements</h2><p>The core workflow uses an AI coding assistant and a video editor. Planned examples cover ChatGPT Codex with CapCut and motion graphics rendered with Remotion. Photoshop and Higgsfield are optional asset tools under review.</p>
          ${questions([
            ['Do I need every app?', 'The core exercise uses an AI assistant, an editor and footage you can edit. Optional graphics and image tools can be added when needed.'],
            ['What will it cost?', 'The planned launch price is US$15 for the guide. Any software subscriptions or usage charges are separate.'],
            ['When can I buy it?', 'The guide is in development. Checkout will open after the setup instructions and download have been tested.'],
          ])}
        </div>
        <aside class="side-panel"><div class="blueprint-cover" aria-hidden="true">
          <span class="mono">Timra Learn</span><strong>AI Video<br>Editing<br>Blueprint</strong>
          <div class="cover-tracks"><i></i><i></i><i></i></div>
        </div><p class="price mono">US$15</p><p>Planned one-time price. Coming soon.</p>
        ${link('/#content-system', 'See Timra’s content workflow')}</aside>
      </div></section>`,
  },
];
