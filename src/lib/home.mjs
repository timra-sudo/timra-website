import { services, markets, articles, servicePath, marketPath, articlePath } from './catalog.mjs';
import { esc, icon, link, endCta } from './html.mjs';
import { contentSystemProof } from './proof.mjs';
import { packagesSection, homeFaq } from './conversion.mjs';
import { agentShowcase, capabilityCards, deliverySection } from './positioning.mjs';

export function serviceCards() {
  return `<div class="cards">${services.map((service) => `<article class="service-card">
    <div class="card-top"><span class="card-icon" aria-hidden="true">${service.symbol}</span></div>
    <h3><a href="${servicePath(service.slug)}">${esc(service.short)}</a></h3>
    <p>${esc(service.description)}</p>
    <a class="text-link" href="${servicePath(service.slug)}" aria-label="Explore workflow for ${esc(service.short)}">Explore workflow${icon()}</a>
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

// Product marks from the Google Sheets, Google Drive and Microsoft Word collections on Wikimedia Commons.
const workflowIcons = [
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 64 88">
    <g id="Layer_4">
    <path fill="#0DC54C" d="M58,88H6c-3.3,0-6-2.7-6-6V6c0-3.3,2.7-6,6-6h36l22,22v60C64,85.3,61.3,88,58,88z"/>
    <path fill="#08962D" d="M42,0l22,22H42V0z"/>
    <path fill="#FDFFFF" d="M12,34.5v28h40v-28H12z M17,39.5h12.5V46H17V39.5z M17,51h12.5v6.5H17V51z M47,57.5H34.5V51H47V57.5z M47,46
		H34.5v-6.5H47V46z"/>
    </g>
  </svg>`,
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 35 36">
    <defs><radialGradient id="timra-word-1" cx="-619.29" cy="488.84" fx="-619.29" fy="488.84" r="1" gradientTransform="translate(29495.74 9885.89) scale(47.57 -20.15)" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#1657f4"/><stop offset=".57" stop-color="#0036c4"/></radialGradient><linearGradient id="timra-word-2" x1="5" y1="97" x2="27.97" y2="97" gradientTransform="translate(0 116) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#66c0ff"/><stop offset=".26" stop-color="#0094f0"/></linearGradient><radialGradient id="timra-word-3" cx="-637.72" cy="517.98" fx="-637.72" fy="517.98" r="1" gradientTransform="translate(-40017.96 -12225.34) rotate(133.55) scale(29.36 -72.32)" gradientUnits="userSpaceOnUse"><stop offset=".14" stop-color="#d471ff"/><stop offset=".83" stop-color="#509df5" stop-opacity="0"/></radialGradient><radialGradient id="timra-word-4" cx="-611.76" cy="514.18" fx="-611.76" fy="514.18" r="1" gradientTransform="translate(-52234.57 11411.47) rotate(90) scale(18.62 -101.65)" gradientUnits="userSpaceOnUse"><stop offset=".28" stop-color="#4f006f" stop-opacity="0"/><stop offset="1" stop-color="#4f006f"/></radialGradient><linearGradient id="timra-word-5" x1="5" y1="107.22" x2="35" y2="106.72" gradientTransform="translate(0 116) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9deaff"/><stop offset=".2" stop-color="#3bd5ff"/></linearGradient><radialGradient id="timra-word-6" cx="-650.27" cy="515.34" fx="-650.27" fy="515.34" r="1" gradientTransform="translate(-26921.47 -31089.42) rotate(166.85) scale(29.49 -70.64)" gradientUnits="userSpaceOnUse"><stop offset=".06" stop-color="#e4a7fe"/><stop offset=".54" stop-color="#e4a7fe" stop-opacity="0"/></radialGradient><radialGradient id="timra-word-7" cx="-600.8" cy="515.58" fx="-600.8" fy="515.58" r="1" gradientTransform="translate(1363.5 17878.99) rotate(45) scale(22.63 -22.63)" gradientUnits="userSpaceOnUse"><stop offset=".08" stop-color="#367af2"/><stop offset=".87" stop-color="#001a8f"/></radialGradient><radialGradient id="timra-word-8" cx="-598.04" cy="557.24" fx="-598.04" fy="557.24" r="1" gradientTransform="translate(-7105.12 6724.6) rotate(90) scale(11.2 -12.77)" gradientUnits="userSpaceOnUse"><stop offset=".59" stop-color="#2763e5" stop-opacity="0"/><stop offset=".97" stop-color="#58aafe"/></radialGradient></defs><path d="M5,27.09l14-17.09,16,11.11v11.39c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6-2.69-6-6v-2.91Z" fill="url(#timra-word-1)"/><path d="M5,15.04c0-2.49,2.01-4.5,4.5-4.5h20.39l5.11-2.54v12.5c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6,2.69-6,6v-14.96Z" fill="url(#timra-word-2)"/><path d="M5,15.04c0-2.49,2.01-4.5,4.5-4.5h20.39l5.11-2.54v12.5c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6,2.69-6,6v-14.96Z" fill="url(#timra-word-3)" fill-opacity=".6"/><path d="M5,15.04c0-2.49,2.01-4.5,4.5-4.5h20.39l5.11-2.54v12.5c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6,2.69-6,6v-14.96Z" fill="url(#timra-word-4)" fill-opacity=".1"/><path d="M5,6C5,2.69,7.69,0,11,0h20.5c1.93,0,3.5,1.57,3.5,3.5v5c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6,2.69-6,6V6Z" fill="url(#timra-word-5)"/><path d="M5,6C5,2.69,7.69,0,11,0h20.5c1.93,0,3.5,1.57,3.5,3.5v5c0,1.93-1.57,3.5-3.5,3.5H11c-3.31,0-6,2.69-6,6V6Z" fill="url(#timra-word-6)" fill-opacity=".8"/><rect y="17" width="16" height="16" rx="3.25" ry="3.25" fill="url(#timra-word-7)"/><rect y="17" width="16" height="16" rx="3.25" ry="3.25" fill="url(#timra-word-8)" fill-opacity=".65"/><path d="M13.49,20.43l-1.97,9.14h-2.35s-1.16-5.48-1.16-5.48l-1.22,5.49h-2.38l-1.89-9.14h1.94l1.17,6.03,1.16-6.03h2.38l1.21,6.03,1.14-6.03h1.97Z" fill="#fff"/>
  </svg>`,
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 87.3 78">
    <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
    <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
    <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
    <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
    <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
    <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
  </svg>`,
];

function workflow() {
  const sample = [8, 11, 9, 14];
  const total = sample.reduce((sum, count) => sum + count, 0);
  const tasks = [
    ['Google Sheets', `${total} enquiries counted`],
    ['Microsoft Word', 'Weekly brief drafted'],
    ['Google Drive', 'Folder suggested: Weekly Reports'],
  ];
  return `<div class="workflow-figure">
    <figure class="workflow-panel" data-hero-demo data-enquiries="${sample.join(',')}">
      <figcaption class="demo-caption">
        <svg class="bot-face" aria-hidden="true" focusable="false" viewBox="0 0 56 56">
          <path d="M28 8v9M11 26H7v11h4m34-11h4v11h-4" stroke="#c6f432" stroke-width="2" fill="none"/>
          <circle cx="28" cy="7" r="3" fill="#c6f432"/>
          <rect x="11" y="17" width="34" height="29" rx="10" fill="#263226" stroke="#c6f432" stroke-width="2"/>
          <rect x="20" y="26" width="4" height="7" rx="2" fill="#c6f432"/>
          <rect x="32" y="26" width="4" height="7" rx="2" fill="#c6f432"/>
          <path d="M24 38q4 3 8 0" stroke="#c6f432" fill="none" stroke-linecap="round"/>
        </svg>
        <span><strong>Scout</strong><small>Weekly reporting agent</small></span>
        <span class="demo-label mono">Sample run</span>
      </figcaption>
      <div class="screen-body">
        <ul class="workflow-steps">${tasks.map(([tool, result], index) =>
          `<li><span class="step-icon">${workflowIcons[index]}</span><div><strong${index === 0 ? ' data-enquiry-total' : ''}>${esc(result)}</strong><small>${esc(tool)}</small></div></li>`).join('')}</ul>
        <div class="demo-actions" hidden>
          <button type="button" class="button outline" data-run-report>Run sample</button>
          <a class="text-link" data-report-download download="scout-weekly-brief.rtf" hidden>Download brief</a>
          <span class="sr-only" role="status" data-report-status></span>
        </div>
      </div>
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

export function home() {
  return `
  <link rel="stylesheet" href="/home-animation.css">
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i>Custom AI agents for small businesses</p>
        <h1>Your business.<br>Your own <em>AI team.</em></h1>
        <p class="lede">We build AI agents that take recurring work off your plate using the tools you already have.</p>
        <div class="actions">
          ${link('/contact/#enquiry', 'Build My AI Team', 'button primary')}
          ${link('#content-system', 'See Our Work', 'text-link')}
        </div>
      </div>
      ${workflow()}
    </div>
  </section>
  <section class="section" id="capabilities" aria-labelledby="capabilities-title">
    <div class="container"><div class="section-head"><div><p class="eyebrow"><i></i>What we build</p><h2 id="capabilities-title">Three ways to solve the work.</h2></div>
    <p>Start with one recurring task.</p></div>
    ${capabilityCards()}</div>
  </section>
  ${agentShowcase()}
  ${workflowStory()}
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
      <button type="button" class="button outline" data-demo-play hidden>Play demo</button>
    </figure>
  </section>
  ${contentSystemProof()}
  ${packagesSection()}
  ${deliverySection()}
  ${homeFaq()}
  ${endCta()}
  <script src="/assets/home-agents.js" defer></script>`;
}
