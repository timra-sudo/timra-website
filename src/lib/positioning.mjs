import { esc, formatList, intro, link, endCta } from './html.mjs';
import { services, servicePath } from './catalog.mjs';

const capabilities = [
  {
    path: '/services/custom-ai-agents/',
    label: 'Custom AI agents',
    symbol: '◎',
    title: 'Custom AI Agent Development for Businesses',
    heading: 'Custom AI agent development',
    description: 'Get specialised AI agents built around your company’s processes, knowledge and approvals. Start with one role or a team of agents.',
    intro: 'Give your team AI that already knows the job. Timra configures agents for specific roles using approved company knowledge, instructions, tools and review rules.',
    summary: 'Specialised assistants for reporting, research, content, sales follow-up and other recurring work.',
    sections: [
      ['What an agent can help with', 'A reporting agent can prepare a weekly summary. A support assistant can draft replies from your knowledge base. An onboarding assistant can prepare a checklist from a signed-off brief.'],
      ['How we configure it', 'We agree the task, source material, reusable skills, tool access, output format and approval rules. We test expected cases and exceptions before handover.'],
      ['How many agents make sense', 'Start with one role or build a scoped collection of 10–20 specialised agents for several teams. Each role has a clear purpose and owner. Agents can help people directly or work together in a configured workflow.'],
      ['Where people stay in control', 'Your team approves access and decides which outputs need review. Finance, HR and other sensitive tasks require appropriate permissions, privacy controls and qualified human review.'],
    ],
  },
  {
    path: '/services/custom-ai-tools/',
    label: 'Custom AI tools',
    symbol: '▤',
    title: 'Custom AI Tools and Business Systems',
    heading: 'Custom AI tools and business systems',
    description: 'Have Timra build dashboards, intelligent spreadsheets, reporting tools and internal assistants around your existing business software.',
    intro: 'Give your team a practical tool for a job it repeats. Timra builds around the software you already use where it fits the task and permissions.',
    summary: 'Dashboards, intelligent spreadsheets and internal tools that fit how your team already works.',
    sections: [
      ['What we can build', 'Examples include Google Sheets and Excel systems, reporting dashboards, custom calculators, document generators, research workspaces and internal assistants.'],
      ['What it can look like', 'A reporting tool can bring together approved inputs, highlight missing figures and prepare a summary for review. The team can work from a shared sheet or dashboard.'],
      ['How we fit it to your existing software', 'We check what your current tools support, which records the tool can access and what it costs to run. Any new subscriptions or usage costs are agreed before the build.'],
      ['How it is handed over', 'We test with representative inputs and document how to use, update and review the tool. We agree training and optional support where needed.'],
    ],
  },
  {
    path: '/services/ai-workflow-automation/',
    label: 'AI workflow automation',
    symbol: '↳',
    title: 'AI Workflow Automation Services for Businesses',
    heading: 'AI workflow automation services',
    description: 'Connect business tools, agents and approval steps to automate recurring work. Timra designs, integrates, tests and hands over the workflow.',
    intro: 'Connect the steps your team repeats across tools. A workflow can run from a short instruction, a selected action or an agreed trigger.',
    summary: 'Connect triggers, tools, agents and approvals so recurring processes run with fewer handoffs.',
    sections: [
      ['Connect the steps', 'We map the inputs, decisions, outputs and exceptions. The workflow can combine rules, reusable AI skills, specialised agents and the tools your team already uses.'],
      ['Example: content production', 'A research and script brief can feed draft editing, captions, motion graphics and creative review. Approved assets can then move to an organised content calendar.'],
      ['Example: an SEO operating system', 'Keyword research, content planning, technical checks and outreach tracking could feed a shared reporting dashboard. People review recommendations and approve published changes.'],
      ['Test and hand over', 'We measure the manual process, test typical and exception cases, agree review points and document how to run or pause the workflow.'],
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
      <p class="lede">We analyse the work, configure the agents and skills, build the tools and connect them to your approved systems. Then we test the handoffs, document the setup and train your team within the agreed scope.</p>
      ${link('/contact/', 'Talk through a recurring task', 'button primary')}</div>
    <ol class="method-steps">
      <li><span>01</span><div><h3>Agree the job</h3><p>You confirm the scope, approved data, access, costs and who signs off.</p></div></li>
      <li><span>02</span><div><h3>Build and test</h3><p>Timra handles configuration, development, integration and exception testing.</p></div></li>
      <li><span>03</span><div><h3>Hand over</h3><p>Your team gets operating notes and agreed training, with optional ongoing support.</p></div></li>
    </ol>
  </div></section>`;
}

export const capabilityPages = capabilities.map(({ symbol, summary, label, sections, ...page }) => ({
  ...page, service: true, crumbLabel: label, crumbs: [['Services', '/services/']],
  heroLink: link('/contact/', 'Discuss your build', 'button primary'),
  render: (current) => `${intro(current, 'Timra Custom')}
    <section class="section"><div class="container detail-grid">
    <div class="prose">${sections.map(([title, detail]) => `<h2>${esc(title)}</h2><p>${esc(detail)}</p>`).join('')}</div>
    <aside class="side-panel"><p class="eyebrow"><i></i>Related services</p><h2>Explore the full build</h2>
    ${capabilities.filter((item) => item.path !== page.path).map((item) => `<p>${link(item.path, item.label)}</p>`).join('')}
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
    <p>Start with one specialist or connect agents to handle an entire workflow. Your team decides what each agent can access and which decisions need a person.</p></div>
    <div class="department-showcase agent-showcase" data-departments>
      <p>Choose a department to see an example agent at work.</p>
      <div class="department-tabs" data-department-tabs>${agents.map(([name], index) =>
        `<a id="department-tab-${index}" href="#department-panel-${index}">${esc(name)}</a>`).join('')}</div>
      <div class="department-panels">${agents.map(([name, symbol, title, detail, prompt, steps], index) => `
        <div class="department-panel agent-panel" data-department-panel id="department-panel-${index}">
          <div><p class="story-label mono">${esc(name)}</p>
          <h3><span aria-hidden="true">${symbol}</span> ${esc(title)}</h3><p>${esc(detail)}</p>
          <p class="agent-prompt"><strong>Example instruction</strong> ${esc(prompt)}</p></div>
          <div><p class="story-label mono">HOW IT COULD WORK</p>${formatList(steps, 'ol')}
          <p><strong>Example output</strong> ${esc(exampleOutputs[index])}</p>
          ${link('/contact/#enquiry', 'Discuss This Agent')}</div>
        </div>`).join('')}</div>
    </div>
    ${link('/services/custom-ai-agents/', 'Explore custom AI agent development')}
  </div></section>`;
}
