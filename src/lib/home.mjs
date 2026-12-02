import { services, markets, articles, servicePath, marketPath, articlePath } from './catalog.mjs';
import { esc, icon, link } from './html.mjs';
import { contentSystemProof } from './proof.mjs';
import { agentShowcase } from './positioning.mjs';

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

export function customDemos() {
  return `
    <link rel="stylesheet" href="/home-animation.css">
    <section class="section" aria-labelledby="scout-demo-title"><div class="container split-section">
      <div><p class="eyebrow"><i></i>Interactive sample</p><h2 id="scout-demo-title">See Scout build a weekly report.</h2>
      <p class="lede">Run four sample rows and download the generated brief.</p></div>
      ${workflow()}
    </div></section>
    ${agentShowcase()}
    ${workflowStory()}
    <script src="/assets/creative-workflow.js" defer></script>`;
}

function campaignPreview() {
  const assets = [
    ['Reel', 'Approved', 'portrait'],
    ['Carousel', 'Scheduled', 'carousel'],
    ['Paid ad', 'Ready for launch', 'paid'],
  ];
  return `<figure class="workflow-panel campaign-preview">
    <figcaption class="screen-bar mono"><span><b></b> Illustrative workflow</span></figcaption>
    <div class="campaign-body">
      <p class="campaign-brief"><span class="mono">Input</span><strong>Client brief + raw footage</strong></p>
      <div class="campaign-grid">${assets.map(([name, status, type]) => `<div class="campaign-asset">
        <div class="campaign-art is-${type}" aria-hidden="true"><i></i><i></i><i></i></div>
        <strong>${name}</strong><small>${status}</small>
      </div>`).join('')}</div>
      <div class="campaign-receipt"><span aria-hidden="true">✓</span><div><strong>Post published</strong><small>Illustrative confirmation</small></div></div>
    </div>
  </figure>`;
}

const creativeTools = [
  ['ChatGPT / Codex', 'Plan the brief and apply client brand rules.', 'openai'],
  ['Claude Code', 'Run supported tasks and organise the files.'],
  ['Higgsfield', 'Create B-roll or animation when the brief calls for it.', 'higgsfield'],
  ['Remotion', 'Render repeatable, branded motion graphics.', 'remotion'],
  ['Canva', 'Prepare overlays, carousel slides and covers.'],
  ['CapCut', 'Review and refine an editable video project where supported.', 'capcut'],
];

function creativeWorkflow() {
  return `<section class="section creative-workflow" id="how-it-works" aria-labelledby="workflow-title"><div class="container">
    <div class="section-head"><div><p class="eyebrow"><i></i>How it works</p><h2 id="workflow-title">From the first idea to the live post.</h2></div>
    <p>Send your client’s brief and raw footage. Specialist agents prepare the work, then your editor reviews and approves it before anything goes live.</p></div>
    <ol class="creative-steps" aria-label="Specialist agents">
      <li><span class="mono">01</span><h3>Research &amp; scripting</h3><p>Turn the brief into research, hooks and scripts.</p></li>
      <li><span class="mono">02</span><h3>Video editing</h3><p>Assemble the footage, first cut and captions.</p></li>
      <li><span class="mono">03</span><h3>Motion graphics</h3><p>Prepare titles, overlays and animations.</p></li>
      <li><span class="mono">04</span><h3>Brand consistency</h3><p>Apply the client’s tone, colours and approved assets.</p></li>
      <li><span class="mono">05</span><h3>Creative variations</h3><p>Adapt hooks, offers and formats for each channel.</p></li>
      <li><span class="mono">06</span><h3>Quality checks</h3><p>Check the brief, captions, links and export settings. Flag exceptions for the editor.</p></li>
    </ol>
    <div class="editor-gate"><div><h3>Human editor review and approval</h3><p>Your editor checks the drafts, makes the final changes and approves each asset.</p></div>
    <div><h3>Approved assets go live</h3><p>Deliver video ads, Reels, carousels, Reel covers and Stories. Schedule approved content and verify what published.</p></div></div>
    <h3 class="tool-heading">The tools behind the workflow</h3>
    <ul class="tool-grid">${creativeTools.map(([name, detail, mark]) => `<li><strong class="tool-name">${mark ? `<span class="tool-mark" data-tool="${mark}" aria-hidden="true"></span>` : ''}${name}</strong><small>${detail}</small></li>`).join('')}</ul>
    <p class="small">Independent implementation using third-party tools.</p>
  </div></section>`;
}

function creativeDelivery() {
  return `<section class="section" id="delivery"><div class="container split-section">
    <div><p class="eyebrow"><i></i>Timra Creative Engine</p><h2>Give your team more time for the campaign.</h2>
      <p class="lede">Get out of the approval chase. Give your team room to test more hooks and offers, spend more time on strategy, and keep clients clear on what’s going live.</p>
      ${link('/contact/#enquiry', 'Build My Creative System', 'button primary')}</div>
    <ol class="creative-steps delivery-steps">
      <li><span class="mono">01</span><h3>Scope the bottleneck</h3><p>Map your formats, client rules, approval owners and publishing channels.</p></li>
      <li><span class="mono">02</span><h3>Build and test</h3><p>Run a representative brief through review and check the publishing handoff.</p></li>
      <li><span class="mono">03</span><h3>Hand over</h3><p>Train your team on the workflow, what to check and when to step in.</p></li>
    </ol>
  </div></section>`;
}

function waysToWork() {
  const paths = [
    ['Learn the workflow', 'Use the guide to get started, or ask Timra to train your team on briefs, prompting and review.', '/learn/', 'Explore guides'],
    ['Have Timra build the system', 'We configure your agents, brand rules and approval steps around the tools your team already uses.', '/contact/#enquiry', 'Discuss a system build'],
    ['Automate one step', 'Start with a bottleneck such as producing variants, checking captions or handing off approved posts.', '/contact/#enquiry', 'Discuss an automation'],
  ];
  return `<section class="section services-block" id="ways-to-work" aria-labelledby="ways-title"><div class="container">
    <div class="section-head"><h2 id="ways-title">Three ways to work with Timra.</h2><p>Pick the level of support that fits your team.</p></div>
    <div class="cards">${paths.map(([name, description, href, action]) => `<article class="service-card"><h3>${name}</h3><p>${description}</p>${link(href, action)}</article>`).join('')}</div>
    <div class="editor-gate">
      <div><h3>Prompt in your team’s AI workspace</h3><p>Submit the brief in ChatGPT, Claude Code or another supported platform. Timra configures the instructions, approved tools and access for the way your team works.</p></div>
      <div><h3>Open the editable cut in CapCut</h3><p>Where the tested setup supports an editable project, your editor opens it in CapCut and approves the final version before publishing.</p></div>
    </div>
  </div></section>`;
}

const creativeFaq = [
  ['Where does the system live?', 'The prompt starts in your approved AI workspace. Timra configures the production steps and handoffs separately around the platforms you use. Your editor reviews a supported editable project in CapCut.'],
  ['Who approves and publishes?', 'Your team approves what goes live. We agree which channels we can connect, how publishing is handled and who verifies it.'],
  ['Can my editors change the work?', 'We test a supported CapCut project with your team. Edits such as cuts and captions can be scoped as editable layers. Rendered assets, including some motion graphics, are delivered as media.'],
  ['Will it follow each client’s brand?', 'We keep each client’s source files, rules and approvals separate. We test the same production workflow against the approved brief for each client.'],
  ['Can it help with comments?', 'Optional engagement can triage comments or draft replies for review on supported channels. We agree which replies your team wants to handle directly.'],
];

export function home() {
  return `
  <link rel="stylesheet" href="/home-animation.css">
  <section class="hero creative-hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i>AI automation for marketing agencies</p>
        <h1>Get more campaigns <em>live with AI.</em></h1>
        <p class="lede">Timra builds AI agents and automation that take your agency from the first idea to live carousels, Reels, Stories and paid ads.</p>
        <div class="actions">
          ${link('/contact/#enquiry', 'Build My Creative System', 'button primary')}
          ${link('#content-system', 'See It in Action', 'text-link')}
        </div>
      </div>
      ${campaignPreview()}
    </div>
  </section>
  ${contentSystemProof()}
  ${creativeWorkflow()}
  <section class="section method-band" id="method">
    <div class="container split-section">
      <div><p class="eyebrow"><i></i>Our method</p><h2>Test it on a real Tuesday.</h2>
      <p class="lede">We measure one brief from the first draft to the live post. Your team reviews time spent, revisions and what still needs a person. Use your campaign tracking to see which ideas earn leads and sales.</p>
      ${link('/method/', 'Read the test method', 'text-link')}</div>
      <ol class="method-steps">
        <li><span>01</span><div><h3>Record the baseline</h3><p>Track hands-on time and the time from brief to live.</p></div></li>
        <li><span>02</span><div><h3>Check two sets of brand rules</h3><p>Test the same production steps against each client’s approved styles and assets.</p></div></li>
        <li><span>03</span><div><h3>Review what shipped</h3><p>Check approved assets, revisions and cost per creative. Measure campaign results separately.</p></div></li>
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
  ${creativeDelivery()}
  ${waysToWork()}
  <section class="section services-block" id="pricing" aria-labelledby="pricing-title"><div class="container split-section">
    <div><h2 id="pricing-title">Start with the work you need.</h2><p class="lede">Creative Engine projects are quoted after we agree the formats, approval steps and publishing scope.</p></div>
    <div class="side-panel"><h3>7-Day Workflow Fix Sprint</h3><p>One eligible workflow with a fixed scope.</p>
    <p class="price mono">${markets.map(market => esc(market.price.replace(/^\$/, 'US$'))).join(' / ')}</p>
    ${link('/services/workflow-fix-sprint/', 'See sprint scope and pricing')}</div>
  </div></section>
  <section class="section" id="capabilities"><div class="container split-section">
    <div><p class="eyebrow"><i></i>Timra Custom AI</p><h2>Custom AI for other businesses.</h2>
      <p class="lede">Explore custom agents, tools and workflow automation for recurring work outside creative production.</p>
      ${link('/custom/', 'Explore Custom AI', 'button outline')}</div>
    <div class="side-panel"><h3>Prefer to build your own?</h3><p>The AI Video Editing Guide is a US$15 digital guide for CapCut, Codex and Claude Code.</p>
      ${link('/learn/ai-video-editing-blueprint/', 'View the guide')}</div>
  </div></section>
  <section class="section" id="faq"><div class="container split-section"><h2>Questions before we build?</h2>
    <div class="faq">${creativeFaq.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div>
  </div></section>
  <section class="wrap-cta"><div class="container end-cta">
    <div><p class="eyebrow"><i></i>Tell us about your agency</p><h2>Which campaign keeps getting stuck?</h2></div>
    ${link('/contact/#enquiry', 'Build My Creative System', 'button primary')}
  </div></section>
  <script src="/assets/creative-workflow.js" defer></script>`;
}
