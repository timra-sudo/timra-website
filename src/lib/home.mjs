import { services, markets, articles, servicePath, marketPath, articlePath } from './catalog.mjs';
import { esc, icon, link, endCta } from './html.mjs';
import { contentSystemProof } from './proof.mjs';
import { pathwayCards } from './offers.mjs';
import { agentShowcase, capabilityCards, deliverySection } from './positioning.mjs';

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
  ['Map the repeat work', 'The team pulls updates from spreadsheets, email and notes and reassembles the same report each week.', 'Manual handoffs', ['Spreadsheets', 'Inbox threads', 'Weekly notes']],
  ['Give agents a role', 'Timra assigns research, reporting and quality checks to specialised agents with a clear scope.', 'Specialised agents', ['Research', 'Reporting', 'Quality checks']],
  ['Configure what they know', 'Each agent gets approved company context, reusable skills and instructions for the expected output.', 'Company knowledge', ['Approved SOP', 'Brand rules', 'Report template']],
  ['Connect the right tools', 'Timra connects authorised files, tables and dashboards, with limits on which actions the workflow can perform.', 'Approved connections', ['Shared files', 'Data table', 'Dashboard']],
  ['Give one instruction', 'A team member asks for a weekly summary. The configured workflow collects and checks the agreed inputs.', 'Prepare this week’s report', ['Collect inputs', 'Check totals', 'Draft summary']],
  ['Review the output', 'The workflow prepares a draft with missing data flagged and a named owner to check it before sharing.', 'Report ready for human review', ['Summary draft', 'Exceptions', 'Team reviewer']],
];

function workflowStory() {
  return `<section class="section systems-story" id="workflow-story" aria-labelledby="workflow-story-title">
    <div class="container">
      <div class="section-head">
        <div><p class="eyebrow"><i></i>Illustrative workflow</p><h2 id="workflow-story-title">From repeat work to an AI team.</h2></div>
        <p>See how Timra configures agents, connects the tools and turns one instruction into a report your team can review.</p>
      </div>
      <div class="story-grid">
        <div class="story-board agent-story" data-story-board data-stage="0" aria-hidden="true">
          <div class="story-window">
            <p class="story-label mono">WEEKLY REPORT WORKFLOW</p>
            <div class="agent-story-inputs">${workflowStages.map(([, , , inputs]) => `
              <div class="story-inputs">${inputs.map((item) => `<span>${esc(item)}</span>`).join('')}</div>`).join('')}</div>
            <div class="story-connectors"><i></i><i></i><i></i></div>
            <div class="story-core"><span class="mono">TIMRA WORKFLOW</span><strong data-story-output>Manual handoffs</strong></div>
            <div class="story-meter">${workflowStages.map(() => '<i></i>').join('')}</div>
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

export function home(_page, settings) {
  return `
  <link rel="stylesheet" href="/home-animation.css">
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i>Custom AI agents, tools and workflows</p>
        <h1>Give your team <em>hours back.</em></h1>
        <p class="lede">Timra builds the AI agents, tools and workflows your business needs. We handle the setup, integrations and testing so your team can get more done.</p>
        <div class="actions">
          ${link('/contact/', settings.booking ? 'Book your free workflow audit' : 'Explore the free workflow audit', 'button primary')}
          ${link('/learn/', 'Explore guides', 'text-link')}
        </div>
      </div>
      ${workflow()}
    </div>
  </section>
  <div class="trust-bar"><div class="container trust-grid">
    <span><b>✓</b> Built around your business</span>
    <span><b>◷</b> Tested against real tasks</span>
    <span><b>↳</b> Clear handover for your team</span>
  </div></div>
  <section class="section" id="capabilities" aria-labelledby="capabilities-title">
    <div class="container"><div class="section-head"><div><p class="eyebrow"><i></i>What we build</p><h2 id="capabilities-title">Three ways to solve the work.</h2></div>
    <p>Use one capability on its own or connect all three in a system built for your team.</p></div>
    ${capabilityCards()}</div>
  </section>
  ${agentShowcase()}
  ${workflowStory()}
  ${deliverySection()}
  ${contentSystemProof()}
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
