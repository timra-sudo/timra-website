import { bookingLink, esc, formatList, intro, link, endCta } from './html.mjs';
import { services, servicePath } from './catalog.mjs';

const capabilities = [
  {
    path: '/services/custom-ai-agents/',
    label: 'Custom AI agents',
    symbol: '◎',
    title: 'Custom AI Agent Development for Businesses',
    heading: 'Custom AI agent development',
    description: 'Get specialised AI agents built around your company’s processes, knowledge and approvals. Start with one role or a team of agents.',
    intro: 'Give your team AI that knows the job, the rules and when to ask for help.',
    summary: 'Specialists for reporting, research, content and follow-up.',
    sections: [
      ['What an agent can help with', 'An agent can summarise reports, draft support replies or turn a brief into an onboarding checklist.'],
      ['Example: agents for marketing agencies', 'A research agent can sort buyer objections from approved inputs. A creative agent uses those objections to draft ad angles, and an editor decides what goes into production.'],
      ['How we configure it', 'We agree the job, tool access and review rules, then test it before handover.'],
      ['How many agents make sense', 'Start with one role or connect agents that pass work between teams.'],
      ['Where people stay in control', 'You approve access and review rules. Sensitive work requires the right permissions, privacy controls and qualified review.'],
    ],
  },
  {
    path: '/services/custom-ai-tools/',
    label: 'Custom AI tools',
    symbol: '▤',
    title: 'Custom AI Tools and Business Systems',
    heading: 'Custom AI tools and business systems',
    description: 'Have Timra build dashboards, intelligent spreadsheets, reporting tools and internal assistants around your existing business software.',
    intro: 'Get a tool for a repeat job, built around the software you use where supported.',
    summary: 'Dashboards, spreadsheets and tools built around your team.',
    sections: [
      ['What we can build', 'Examples include Google Sheets and Excel systems, reporting dashboards, custom calculators, document generators, research workspaces and internal assistants.'],
      ['What it can look like', 'A shared sheet or dashboard can flag missing figures and draft a report.'],
      ['How we fit it to your existing software', 'We check compatibility, access and running costs before we build.'],
      ['How it is handed over', 'We test with real examples and show your team how to use the tool.'],
    ],
  },
  {
    path: '/services/ai-workflow-automation/',
    label: 'AI workflow automation',
    symbol: '↳',
    title: 'AI Workflow Automation Services for Businesses',
    heading: 'AI workflow automation services',
    description: 'Connect business tools, agents and approval steps to automate recurring work. Timra designs, integrates, tests and hands over the workflow.',
    intro: 'Connect repeat tasks across your tools. Start with a prompt, a click or an agreed trigger.',
    summary: 'Connect triggers, tools, agents and approvals so recurring processes run with fewer handoffs.',
    sections: [
      ['Connect the steps', 'We map what comes in, what goes out and who handles anything unusual.'],
      ['Example: content production', 'Turn a brief into edits, captions and graphics, then add approved assets to a content calendar.'],
      ['Example: an SEO operating system', 'Bring keyword research, content plans and technical checks into one dashboard for review.'],
      ['Test and hand over', 'We test normal and unusual cases, then show your team how to review, run or pause the workflow.'],
    ],
  },
];

export function capabilityCards() {
  return `<div class="cards">${capabilities.map(({ path, label, symbol, summary }) => `
    <article class="service-card">
      <div class="card-top"><span class="card-icon" aria-hidden="true">${symbol}</span></div>
      <h3><a href="${path}">${esc(label)}</a></h3>
      <p>${esc(summary)}</p>${link(path, 'Explore ' + label.toLowerCase())}
    </article>`).join('')}</div>`;
}

export function deliverySection() {
  return `<section class="section method-band"><div class="container split-section">
    <div><p class="eyebrow"><i></i>Done-for-you implementation</p><h2>We handle the build.</h2>
      <p class="lede">We build and test the system, then show you how to use it.</p>
      ${bookingLink('Talk through a recurring task', 'button primary')}</div>
    <ol class="method-steps">
      <li><span>01</span><div><h3>Agree the job</h3><p>Agree scope, access, costs and approvals.</p></div></li>
      <li><span>02</span><div><h3>Build and test</h3><p>We build and test with real examples.</p></div></li>
      <li><span>03</span><div><h3>Hand over</h3><p>Get setup notes, agreed training and optional support.</p></div></li>
    </ol>
  </div></section>`;
}

export const capabilityPages = capabilities.map(({ symbol, summary, label, sections, ...page }) => ({
  ...page, service: true, crumbLabel: label, crumbs: [['Services', '/services/']],
  heroLink: bookingLink('Discuss your build', 'button primary'),
  render: (current) => `${intro(current, 'Timra Custom')}
    <section class="section"><div class="container detail-grid">
    <div class="prose">${sections.map(([title, detail]) => `<h2>${esc(title)}</h2><p>${esc(detail)}</p>`).join('')}</div>
    <aside class="side-panel"><p class="eyebrow"><i></i>Related services</p><h2>Explore the full build</h2>
    ${capabilities.filter((item) => item.path !== page.path).map((item) => `<p>${link(item.path, item.label)}</p>`).join('')}
    <p>${link('/services/creative-automation/', 'Explore creative automation for agencies')}</p>
    ${link('/method/', 'See how Timra tests a build')}</aside>
    </div></section>
    ${page.path === '/services/ai-workflow-automation/' ? `<section class="section"><div class="container prose"><h2>Common workflows</h2>
      <ul>${services.map((service) => `<li>${link(servicePath(service.slug), service.short)}</li>`).join('')}</ul></div></section>` : ''}
    ${deliverySection()}${endCta()}`,
}));

const agents = [
  ['Operations', '↳', 'Operations assistant', 'Turns approved procedures into checklists and flags gaps.', 'Prepare the weekly operations handover.', ['Read the approved SOP and shared task list.', 'Assemble owners and deadlines.', 'Flag missing updates for the team lead.']],
  ['Marketing', '✦', 'Marketing reporting agent', 'Summarises campaign data and drafts recommendations.', 'Prepare this week’s marketing performance report.', ['Read authorised campaign data.', 'Compare results and flag notable changes.', 'Draft the report and recommendations for review.']],
  ['Finance', '▤', 'Reporting assistant', 'Checks reporting inputs and outlines discrepancies.', 'Prepare the monthly figures for review.', ['Collect approved figures and check for missing entries.', 'Organise exceptions and draft the summary.', 'Send the draft to the finance reviewer.']],
  ['Sales', '↗', 'Follow-up agent', 'Researches a lead and drafts a next step.', 'Prepare a follow-up for this qualified enquiry.', ['Read the authorised enquiry and CRM context.', 'Draft a reply and recommend a next step.', 'Leave the decision to send with the owner.']],
  ['HR', '◎', 'Onboarding assistant', 'Turns an approved starter brief into onboarding tasks.', 'Draft an onboarding checklist for the new role.', ['Read the approved role brief and policy checklist.', 'Draft tasks and route them to owners.', 'Have HR review before sharing.']],
  ['Customer service', '◇', 'Support response assistant', 'Finds relevant guidance and prepares a response.', 'Draft a reply to this support request.', ['Look up approved help articles.', 'Draft a reply and flag unclear cases.', 'Leave approval with the support team.']],
  ['IT and data', '⌖', 'Data quality agent', 'Finds missing fields and possible duplicates.', 'Check this approved dataset before reporting.', ['Run the agreed checks.', 'List suspect records and why they were flagged.', 'Let a data owner approve corrections.']],
  ['Procurement', '⊞', 'Purchase intake agent', 'Organises requests for the authorised approver.', 'Prepare this supplier request for approval.', ['Check required supplier information.', 'Summarise the request alongside policy criteria.', 'Route to the person authorised to approve it.']],
  ['Administration', '≡', 'Document intake assistant', 'Prepares incoming documents for filing.', 'Sort this week’s approved documents.', ['Check file types and required fields.', 'Suggest names and destinations.', 'Flag private or incomplete files for review.']],
];

const exampleOutputs = [
  'A handover checklist with owners, deadlines and two missing updates flagged.',
  'A campaign summary with spend, changes in cost per lead and items to investigate.',
  'A draft month-end summary with missing entries listed by source.',
  'A draft follow-up with one qualifying question and a suggested booking link.',
  'A first-week checklist covering access, training and named task owners.',
  'A draft support reply with links to the guidance it uses.',
  'A list of possible duplicates and incomplete rows for the data owner.',
  'An approval brief with supplier details, missing documents and policy checks.',
  'A filing list with suggested file names and incomplete documents flagged.',
];

export function agentShowcase() {
  return `<section class="section" id="ai-agents" aria-labelledby="agent-demo-title"><div class="container">
    <div class="section-head"><div><p class="eyebrow"><i></i>Illustrative agent library</p><h2 id="agent-demo-title">Meet your new AI team.</h2></div>
    <p>Start with one specialist or connect a team. You set the access and review rules.</p></div>
    <div class="department-showcase agent-showcase" data-departments>
      <div class="department-tabs" data-department-tabs>${agents.map(([name], index) =>
        `<a id="department-tab-${index}" href="#department-panel-${index}">${esc(name)}</a>`).join('')}</div>
      <div class="department-panels">${agents.map(([name, symbol, title, detail, prompt, steps], index) => `
        <div class="department-panel agent-panel" data-department-panel id="department-panel-${index}">
          <div><p class="story-label mono">${esc(name)}</p>
          <h3><span aria-hidden="true">${symbol}</span> ${esc(title)}</h3><p>${esc(detail)}</p>
          <p class="agent-prompt"><strong>Example instruction</strong> ${esc(prompt)}</p></div>
          <div><p class="story-label mono">HOW IT COULD WORK</p>${formatList(steps, 'ol')}
          <p><strong>Example output</strong> ${esc(exampleOutputs[index])}</p>
          ${bookingLink('Discuss This Agent')}</div>
        </div>`).join('')}</div>
    </div>
    ${link('/services/custom-ai-agents/', 'Explore custom AI agent development')}
  </div></section>`;
}
