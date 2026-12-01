import { services, markets, articles, servicePath, marketPath, articlePath } from './catalog.mjs';
import { esc, icon, link, endCta } from './html.mjs';
import { contentSystemProof } from './proof.mjs';
import { pathwayCards } from './offers.mjs';

export function serviceCards() {
  return `<div class="cards">${services.map((service) => `<article class="service-card">
    <div class="card-top"><span class="card-icon" aria-hidden="true">${service.symbol}</span></div>
    <h3><a href="${servicePath(service.slug)}">${esc(service.short)}</a></h3>
    <p>${esc(service.description)}</p>
    <a class="text-link" href="${servicePath(service.slug)}" aria-label="Explore ${esc(service.short)}">Explore workflow${icon()}</a>
  </article>`).join('')}</div>`;
}

export function articleCards() {
  return `<div class="cards article-cards">${articles.map((article) => `<article class="service-card">
    <p class="tag mono">${esc(article.category)}</p><h3><a href="${articlePath(article.slug)}">${esc(article.title)}</a></h3>
    <p>${esc(article.description)}</p>
    ${link(articlePath(article.slug), 'Read the guide', 'text-link')}
  </article>`).join('')}</div>`;
}

export function marketLinks() {
  return `<div class="market-links">${markets.map((market) => `<a href="${marketPath(market.slug)}">
    <span class="mono">${market.currency}</span><strong>${esc(market.label ?? market.name)}</strong>${icon()}
  </a>`).join('')}</div>`;
}

function workflow() {
  const steps = [
    ['01', 'Enquiry received', 'Website form → shared inbox', 'Captured', 'ok', '↘'],
    ['02', 'Check the details', 'Required fields and duplicates', 'Checked', 'ok', '✓'],
    ['03', 'Send a booking link', 'Approved reply and calendar', 'Ready', 'ok', '↗'],
    ['04', 'Route exceptions', 'Unclear requests go to a person', 'Manual review', 'manual', '↳'],
  ];
  return `<div class="workflow-figure">
    <figure class="workflow-panel">
      <div class="screen-bar mono"><span><b></b> TIMRA / WORKFLOW LAB</span></div>
      <div class="screen-body">
        <div class="screen-head"><div><h2>Lead-to-booking</h2><p>From first enquiry to next step.</p></div><span class="screen-mark" aria-hidden="true">⌖</span></div>
        <ol class="workflow-steps">${steps.map(([number, title, caption, status, tone, mark]) =>
          `<li><span class="step-icon" aria-hidden="true">${mark}</span><div><strong>${title}</strong><small>${caption}</small></div><span class="status ${tone} mono">${status}</span><span class="sr-only">Step ${number}</span></li>`).join('')}</ol>
      </div>
      <figcaption class="screen-footer mono"><span>Illustrative workflow</span></figcaption>
    </figure>
  </div>`;
}

const workflowStages = [
  ['Give an instruction', 'Turn new enquiries into booking requests. Flag unclear requests for a person.', 'Shared brief'],
  ['Activate the workflow', 'Bring the inbox, enquiry form and calendar into one process.', 'Inbox · Form · Calendar'],
  ['Build the output', 'Check the details, prepare an approved reply and attach the right booking link.', 'Reply and booking link'],
  ['Review the result', 'See what is ready to send, what needs approval and who owns the next step.', 'Ready for review'],
];

function workflowStory() {
  return `<section class="section systems-story" id="workflow-story" aria-labelledby="workflow-story-title">
    <div class="container">
      <div class="section-head">
        <div><p class="eyebrow"><i></i>Workflow example</p><h2 id="workflow-story-title">From instruction to review.</h2></div>
        <p>See how a shared inbox and calendar become one process with a clear handoff.</p>
      </div>
      <div class="story-grid">
        <div class="story-board" data-story-board data-stage="0" aria-hidden="true">
          <div class="story-window">
            <p class="story-label mono">LEAD-TO-BOOKING</p>
            <div class="story-inputs"><span>Inbox</span><span>Enquiry form</span><span>Calendar</span></div>
            <div class="story-connectors"><i></i><i></i><i></i></div>
            <div class="story-core"><span class="mono">SHARED WORKFLOW</span><strong data-story-output>Shared brief</strong></div>
            <div class="story-meter"><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
        <ol class="story-steps">${workflowStages.map(([title, detail, output], index) => `
          <li data-story-step data-output="${esc(output)}">
            <span class="mono" aria-hidden="true">0${index + 1}</span>
            <div><h3>${esc(title)}</h3><p>${esc(detail)}</p></div>
          </li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

const departmentWorkflows = [
  ['Operations', 'Task ownership', 'Collect status updates and route overdue work to the person responsible.'],
  ['Marketing', 'Content review', 'Use a shared brief to route drafts and creative assets for approval.'],
  ['Finance', 'Reporting and exceptions', 'Collect inputs for recurring reports and flag missing figures for review.'],
  ['Sales', 'Lead handoff', 'Capture new enquiries, draft an approved response and assign the next step.'],
  ['HR', 'Staff onboarding', 'Turn an approved starter brief into a checklist and route tasks to their owners.'],
  ['Customer service', 'Request routing', 'Sort requests by type and send ambiguous cases to a person.'],
  ['IT and data', 'Data quality checks', 'Flag missing fields or duplicates before records feed a shared report.'],
  ['Procurement', 'Purchase requests', 'Gather supplier details and route requests to the person who can approve them.'],
  ['Administration', 'Document intake', 'File incoming records against a checklist and flag missing documents.'],
];

function departmentShowcase() {
  return `<div class="department-showcase" data-departments>
    <h3>One system for the whole team.</h3>
    <p>Choose a department to see an illustrative workflow.</p>
    <div class="department-tabs" data-department-tabs>${departmentWorkflows.map(([name], index) =>
      `<a id="department-tab-${index}" href="#department-panel-${index}">${esc(name)}</a>`).join('')}</div>
    <div class="department-panels">${departmentWorkflows.map(([name, title, detail], index) => `
      <div class="department-panel" data-department-panel id="department-panel-${index}">
        <p class="story-label mono">${esc(name)}</p>
        <h4>${esc(title)}</h4><p>${esc(detail)}</p>
        <ul aria-label="Shared system components"><li>Task owner</li><li>Shared records</li><li>Review status</li></ul>
      </div>`).join('')}</div>
  </div>`;
}

export function home(_page, settings) {
  return `
  <link rel="stylesheet" href="/home-animation.css">
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i>Custom AI systems and business automation</p>
        <h1>Give your team <em>hours back.</em></h1>
        <p class="lede">Timra builds and tests AI workflows that take recurring admin, reporting and handoffs off your team's plate.</p>
        <div class="actions">
          ${link('/contact/', settings.booking ? 'Book your free workflow audit' : 'Explore the free workflow audit', 'button primary')}
          ${link('/learn/', 'Explore guides', 'text-link')}
        </div>
      </div>
      ${workflow()}
    </div>
  </section>
  <div class="trust-bar"><div class="container trust-grid">
    <span><b>✓</b> One workflow at a time</span>
    <span><b>◷</b> Tested against real tasks</span>
    <span><b>↳</b> Clear handover for your team</span>
  </div></div>
  ${contentSystemProof()}
  ${workflowStory()}
  <section class="section services-block" id="services">
    <div class="container">
      <div class="section-head"><h2>Choose how to get started.</h2><p>Learn the workflow, configure a ready-made system, or have Timra build it for your team.</p></div>
      ${pathwayCards()}
    </div>
  </section>
  <section class="section method-band" id="method">
    <div class="container split-section">
      <div><p class="eyebrow"><i></i>Our method</p><h2>Test it on a real Tuesday.</h2>
      <p class="lede">We time the manual process, test the same task with automation and see what still needs a person. You get the time, cost and limits in writing.</p>
      ${link('/method/', 'Read the test method', 'text-link')}</div>
      <ol class="method-steps">
        <li><span>01</span><div><h3>Measure the work</h3><p>Record the time people spend on the task today.</p></div></li>
        <li><span>02</span><div><h3>Test the exceptions</h3><p>Run representative examples and check the handoffs.</p></div></li>
        <li><span>03</span><div><h3>Show the receipt</h3><p>Share what changed, what it costs and who owns it.</p></div></li>
      </ol>
    </div>
    <figure class="container automation-demo">
      <figcaption id="automation-demo-title">AI automation in action</figcaption>
      <video controls muted loop playsinline preload="none" poster="/assets/timra-workflow-dashboard-640.webp" width="1200" height="900" aria-labelledby="automation-demo-title" src="/assets/timra-ai-automation.mp4">
        <a href="/assets/timra-ai-automation.mp4">Download the AI automation demo</a>
      </video>
      <p>A screen recording of connected workflow steps in an automation editor.</p>
    </figure>
  </section>
  <section class="section"><div class="container">
    <div class="section-head"><h2>What could you automate first?</h2></div>
    ${serviceCards()}
    ${departmentShowcase()}
  </div></section>
  <section class="section markets-block"><div class="container">
    <div class="section-head"><div><p class="eyebrow"><i></i>Where we work</p><h2>Built remotely for<br class="desktop-break"> small service teams.</h2></div>
    <p>Work with Timra from South Africa, the UK or the US. See local pricing and examples for your team.</p></div>
    ${marketLinks()}
  </div></section>
  <section class="section insights-block"><div class="container">
    <div class="section-head"><div><p class="eyebrow"><i></i>Insights</p><h2>Start with better questions.</h2></div>${link('/insights/', 'All guides', 'text-link')}</div>
    ${articleCards()}
  </div></section>
  ${endCta()}
  <script src="/assets/home-interactions.js" defer></script>`;
}
