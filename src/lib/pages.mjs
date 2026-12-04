import { articles, services, markets, articlePath, marketPath, servicePath, workflowSprintPrice } from './catalog.mjs';
import { esc, link, intro, endCta, paragraphs, formatList } from './html.mjs';
import { home, serviceCards, marketLinks, articleCards } from './home.mjs';
import { playgroundPage } from './playground.mjs';
import { pricingPage } from './conversion.mjs';
import { enquiryOptions } from './enquiry-options.mjs';
import { offerPages } from './offers.mjs';
import { capabilityCards, capabilityPages } from './positioning.mjs';

const serviceCrumb = [['Services', '/services/']];
const insightCrumb = [['Insights', '/insights/']];
const marketCrumb = [['Markets', '/markets/']];
const sprintPath = '/services/workflow-fix-sprint/';

function prose(content, className = '') {
  return `<section class="section ${className}"><div class="container"><div class="prose">${content}</div></div></section>`;
}

function questionList(items) {
  return `<div class="faq">${items.map(([question, answer]) =>
    `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div>`;
}

function serviceDetail(page) {
  const service = page.service;
  return `${intro(page, 'Workflow automation')}
    <section class="section"><div class="container detail-grid">
      <div class="prose"><h2>What the workflow does</h2><p>${esc(service.pain)}</p>${formatList(service.flow, 'ol')}
      <h2>What we test before it goes live</h2>${formatList(service.checks)}</div>
      <aside class="side-panel"><p class="eyebrow"><i></i>Test checklist</p><h2>What we measure</h2>${formatList(service.measures)}
      ${link(articlePath(service.article), 'Read a related guide')}</aside>
    </div></section>${endCta()}`;
}

function marketDetail(page, market) {
  return `${intro(page, 'Markets')}
    <section class="section"><div class="container detail-grid">
      <div class="prose"><h2>Where to start</h2>${market.advice.map(([title, body]) => `<h3>${esc(title)}</h3><p>${esc(body)}</p>`).join('')}</div>
      <aside class="side-panel"><p class="eyebrow"><i></i>7-Day Workflow Fix Sprint</p>
      <p class="price mono">${esc(workflowSprintPrice)}</p><p>One workflow, tested and documented, with a recorded handover. We agree on software costs upfront.</p>
      ${link(sprintPath, 'See what’s included')}</aside>
    </div></section>
    ${prose(`<h2>Explore a custom build</h2><p>We build custom agents, tools and workflows for remote teams.</p>${link('/services/', 'Explore our AI services')}`)}
    ${prose(`<h2>Start with a common workflow</h2><p>${esc(market.service.description)}</p>${link(servicePath(market.service.slug), market.service.short)}`)}
    ${endCta()}`;
}

function articleDetail(page, article) {
  const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.date));
  return `${intro(page, article.category)}
    <article>${prose(`<p class="byline mono">Timra <span>·</span> <time datetime="${article.date}">${date}</time></p>
      ${article.sections.map((section) => `<h2>${esc(section.title)}</h2>${paragraphs(section.body)}`).join('')}
      <div class="article-next"><h2>Put it into practice</h2>${link(servicePath(article.service), 'Explore the related service')}
      ${link('/resources/owner-hours-audit/', 'Run the Owner Hours Audit')}</div>`)}</article>`;
}

const fixed = [
  pricingPage,
  playgroundPage,
  {
    path: '/services/creative-automation/', title: 'Content Production Automation for Agencies',
    heading: 'Creative automation for marketing agencies',
    description: 'Automate video edits, Reels, carousels, Stories and paid social ads from one brief. Your editors stay in charge of approval.',
    intro: 'Turn client briefs and raw footage into drafts your editors can approve. Timra builds the system around your team and your clients’ brands.',
    service: true, crumbs: serviceCrumb, crumbLabel: 'Creative Automation',
    heroLink: link('/contact/?package=production-system#enquiry', 'Build My Creative System', 'button primary'),
    render: (p) => `${intro(p, 'Creative production')}
      ${prose(`<h2>From raw footage to ready-to-publish content</h2>
        <p>Start with a brief, footage and brand rules. Your AI agents can research ideas, write scripts, prepare a first edit and flag issues for review.</p>
        <p>Your editor signs off before the workflow hands assets over for scheduling or publishing on supported channels.</p>
        ${link('/#content-system', 'See the workflow in action')}`)}
      ${prose(`<h2>Video editing and paid social ad automation</h2>
        <p>Prepare cuts, captions, motion graphics and assets. Reuse the brief to create Reels, carousels, Stories and paid ads with different hooks or offers to test.</p>
        <p>We agree what should stay editable and test CapCut handoff where supported.</p>`)}
      ${prose(`<h2>Questions agencies ask</h2>${questionList([
        ['Where does the system run?', 'We agree the setup based on your tools, plan and permissions. It can run in a supported ChatGPT or Claude workspace, or through a connected app.'],
        ['Can teams use the system for multiple clients?', 'Yes, when the build covers multiple brands. Each client keeps separate files, rules and approval steps.'],
        ['What can social media automation handle?', 'It can prepare posts and hand off approved assets for scheduling or publishing on agreed channels. Comment sorting and reply drafts can be scoped separately.'],
        ['How do you measure a build?', 'We agree what counts as a finished asset and track editor time, revisions and outputs on a real brief.'],
      ])}`)}
      ${endCta('Choose the right build for your agency.', '/pricing/', 'Compare Packages')}`,
  },
  {
    path: '/', title: 'AI Automation for Marketing Agencies', heading: 'Your business. Your own AI team.',
    description: 'Timra builds custom AI agents and workflows for marketing agencies. Turn briefs and raw footage into ready-to-publish content.',
    motionStyles: true, render: home,
  },
  {
    path: '/services/', title: 'Custom AI Development and Automation Services', heading: 'AI development and automation services',
    description: 'Custom AI agents, tools and workflow automation, from one recurring job to a complete content production system.',
    intro: 'Bring us one task or a whole workflow. We’ll help you decide what to build.',
    render: (p) => `${intro(p, 'Services')}<section class="section"><div class="container"><div class="section-head"><h2>What we build</h2></div>${capabilityCards()}<p>${link('/services/creative-automation/', 'Explore creative automation for agencies')}</p></div></section><section class="section"><div class="container"><div class="section-head"><h2>Common workflows</h2></div>${serviceCards()}</div></section>
      ${prose(`<h2>One workflow in seven days</h2><p>The 7-Day Workflow Fix Sprint covers one fixed-scope build, testing and handover.</p>${link(sprintPath, 'Explore the sprint', 'button primary')}`)}${endCta()}`,
  },
  {
    path: sprintPath, title: '7-Day Workflow Fix Sprint', heading: '7-Day Workflow Fix Sprint',
    description: 'Get one small-business workflow built, tested and documented in seven days. Fixed scope with local pricing for South Africa, the UK and the US.',
    intro: 'Bring us one repetitive task. We’ll build and test it, then show your team how to run it.',
    service: true, crumbs: serviceCrumb, heroLink: link('/contact/', 'Discuss your workflow', 'button primary'),
    render: (p) => `${intro(p, 'Fixed-scope service')}
      <section class="section"><div class="container detail-grid">
        <div class="prose"><h2>What’s included</h2><ul><li>One workflow with a baseline and clear success checks.</li><li>Setup and tests in the agreed tools, including edge cases.</li><li>Setup notes and a recorded walkthrough.</li><li>14 days of fixes for issues within the agreed scope.</li></ul>
        <h2>How the seven days work</h2><p>We agree scope, access and examples before scheduling. You review the tested workflow before it goes live.</p>
        <h2>Common questions</h2>${questionList([
          ['Do we need a new AI tool?', 'We start with your tools and agree on any new software costs upfront.'],
          ['Can you automate more than one task?', 'Choose one workflow with clear inputs and a result you can check.'],
          ['What if a workflow needs a person to approve it?', 'We add that review step and show your team how to pause the workflow.'],
        ])}</div>
        <aside class="side-panel"><p class="eyebrow"><i></i>Fixed pricing</p><h2>Your sprint</h2>
        <p class="price mono">${esc(workflowSprintPrice)}</p>
        <p>Any additional software or usage costs are agreed before the build.</p></aside>
      </div></section>${endCta()}`,
  },
  {
    path: '/method/', title: 'How Timra Tests AI Workflows', heading: 'Test it on a real Tuesday.',
    description: 'See how Timra measures manual work, tests workflow exceptions, records costs and makes pass or fail decisions for small-business automation.',
    intro: 'We start with one job and agree what counts as a pass.',
    render: (p) => `${intro(p, 'Our method')}${prose(`
      <h2>Set the baseline</h2><p>Record the task, inputs, volume and expected result. Track hands-on time and total time separately.</p>
      <h2>Test the same task with automation</h2><p>Use comparable examples. Track setup, cost, reviews, fixes and failures. Check what happens if a tool goes down.</p>
      <h2>Publish what happened</h2><p>A test receipt records the date, task, plan, sample size, time, cost and failures. Critical failures override the score.</p>
      <h2>How the Timra Score works</h2><p>Divide estimated monthly owner hands-on hours saved by verified monthly cost in US dollars. A score of 1.0 or greater is a pass when acceptance checks pass. From 0.5 to under 1.0 is borderline. Below 0.5 or a broken workflow fails.</p>
      <p>We publish the original currency and any conversion basis. We omit the score for zero-cost tests or when the inputs can’t be verified.</p>
      ${link('/scoreboard/', 'View the Timra Scoreboard')}`)}${endCta()}`,
  },
  {
    path: '/about/', title: 'About Timra', heading: 'AI systems built for real work.',
    description: 'Timra builds AI agents and content automation for marketing agencies, plus custom workflows for other teams in South Africa, the UK and the US.',
    intro: 'We build and test AI systems that give agencies more time for creative work.',
    render: (p) => `${intro(p, 'About Timra')}<section class="section"><div class="container detail-grid">
      <div class="prose"><h2>Why Timra exists</h2><p>We help agencies take a brief through creative production with fewer manual handoffs. We also build custom systems for recurring work in other businesses.</p>
      <h2>How we work</h2><p>We measure the job, test real examples and agree who reviews the work. Your team gets clear handover notes.</p>${link('/method/', 'Read our testing method')} ${link('/services/', 'Explore what Timra builds')}</div>
      <figure class="about-visual"><picture><source srcset="/assets/owner-desk-480.webp 480w, /assets/owner-desk-920.webp 920w" sizes="(max-width: 780px) 90vw, 410px" type="image/webp"><img src="/assets/owner-desk-480.webp" width="480" height="320" loading="lazy" decoding="async" alt="A small-business operator taking notes at a workbench"></picture></figure>
    </div></section>${endCta()}`,
  },
  {
    path: '/markets/', title: 'Workflow Automation Across South Africa, the UK and the US', heading: 'Where Timra works',
    description: 'Explore Timra’s workflow automation services and sprint pricing for small service teams in South Africa, the United Kingdom and the United States.',
    render: (p) => `${intro(p, 'Markets')}<section class="section"><div class="container"><h2 class="sr-only">Markets</h2>${marketLinks()}</div></section>${endCta()}`,
  },
  {
    path: '/insights/', title: 'AI Automation Guides for Small Businesses', heading: 'Timra Insights',
    description: 'Practical small-business guides on automating lead follow-up, invoice reminders and choosing what to automate first.',
    intro: 'Simple ways to spend less time on repeat admin.',
    render: (p) => `${intro(p, 'Guides')}<section class="section"><div class="container"><h2 class="sr-only">Latest guides</h2>${articleCards()}</div></section>`,
  },
  {
    path: '/scoreboard/', title: 'Timra Scoreboard: AI Workflow Tests', heading: 'Timra Scoreboard',
    description: 'Where Timra publishes dated AI workflow test results, including time saved, cost, sample size and what failed.',
    intro: 'Each published test shows the task, time, cost and verdict.',
    noindex: true,
    render: (p) => `${intro(p, 'Tool Trial Tuesday')}${prose(`<h2>First receipts to come</h2><p>Test results will appear here after review.</p>${link('/method/', 'See how a test gets scored')}`)}`,
  },
  {
    path: '/resources/owner-hours-audit/', title: 'Free Owner Hours Audit', heading: 'The Owner Hours Audit',
    description: 'Download a free spreadsheet template to measure recurring admin hours and decide which small-business workflow to automate first.',
    intro: 'Compare up to five recurring tasks and decide which one to automate first.',
    render: (p) => `${intro(p, 'Free worksheet')}${prose(`
      <h2>Run a quick audit</h2><ol><li>List your repeat tasks.</li><li>Record weekly runs and minutes per run.</li><li>Multiply runs by minutes, then divide by 60 for weekly hours. Note who handles exceptions.</li><li>Start with a time-consuming task that has clear rules.</li></ol>
      <a class="button primary" href="/assets/owner-hours-audit.csv" download>Download the worksheet <span aria-hidden="true">↓</span></a>
      <p class="small">CSV template for Excel, Google Sheets or Numbers.</p>`)}`,
  },
  {
    path: '/contact/', title: 'Discuss Your Creative Automation Project', heading: 'What would you like to build?',
    description: 'Tell Timra what slows down your creative production, agency operations or other business workflows.',
    intro: 'Tell us what slows your team down. We’ll discuss where to start.',
    render: contact, motionStyles: true,
  },
  {
    path: '/privacy/', title: 'Website Privacy', heading: 'Website privacy',
    description: 'See how Timra handles data on this website and what to include in a first project enquiry.',
    render: (p, settings) => `${intro(p)}${prose(`<h2>Using the site</h2><p>Timra uses Cloudflare Web Analytics to count page visits and measure website performance. This site uses no advertising trackers. The hosting provider may process request information such as an IP address and browser details to deliver and protect the site.</p>
      <h2>Project briefs</h2><p>${settings.directEnquiry ? 'When you submit a brief, Timra uses the details to review and respond to your enquiry. You can also download a local copy.' : 'The brief builder runs in your browser. You can download a local copy or open the brief in your own email app.'} A booking link, when available, opens the provider’s site.</p>
      <p>Use a short summary and the names of the tools involved. Keep customer details, credentials, invoices and other private records out of a first enquiry.</p>${link('/contact/', 'Project contact')}`)}`,
  },
  {
    path: '/disclosure/', title: 'Editorial and Affiliate Disclosure', heading: 'Editorial disclosure',
    description: 'Read how Timra reports test results and discloses sponsorships, affiliate links and limitations.',
    render: (p) => `${intro(p)}${prose(`<h2>Test results and examples</h2><p>We label examples and measured results. Test results list the task, date, tools and limits.</p><h2>Commercial relationships</h2><p>We disclose relevant sponsorships and affiliate links next to the content involved. We score tests independently of commercial relationships.</p>${link('/method/', 'Timra’s testing method')}`)}`,
  },
];

function contact(page, settings) {
  const emailLink = settings.email ? link('mailto:' + settings.email, 'Email Timra') : '';
  const bookingLink = settings.booking ? link(settings.booking, 'Book a free 20-minute audit', 'button primary') : '';
  return `${intro(page, 'Project enquiry')}
    <section class="section" id="enquiry"><div class="container detail-grid">
      <div class="prose"><h2>Tell us about the work</h2>
        <p>Leave out customer records, passwords and private documents. ${link('/privacy/', 'How we handle your details')}</p>
        <form class="brief" id="brief-form" method="post" action="/api/enquiry" data-email="${esc(settings.email)}">
          <div id="custom-enquiry"><label for="project-type">Package or project type</label>
          <select id="project-type" name="projectType" required>
            ${Object.entries(enquiryOptions).map(([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`).join('')}
          </select></div>
          <div class="form-row"><div><label for="name">Name</label><input id="name" name="name" autocomplete="name" maxlength="100" required></div>
          <div><label for="email">Work email address</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" required></div></div>
          <label for="business">Agency or business name</label><input id="business" name="business" autocomplete="organization" maxlength="150" required>
          <fieldset class="form-row" data-brief-assistant hidden disabled>
            <div><label for="platform">Preferred AI platform</label><input id="platform" name="platform" maxlength="100" placeholder="e.g. ChatGPT, Claude or unsure" required></div>
            <div><label for="assistant-type">Type of assistant</label><input id="assistant-type" name="assistantType" maxlength="100" placeholder="e.g. Briefs or client emails" required></div>
          </fieldset>
          <label for="task">Main automation challenge</label>
          <textarea id="task" name="task" rows="4" maxlength="1200" placeholder="Example: Turn client briefs and raw footage into approved, published campaigns." required></textarea>
          <fieldset data-brief-production><legend>Production details (optional)</legend><div class="form-row"><div><label for="software">Current tools or editing software (optional)</label><input id="software" name="software" maxlength="160"></div>
          <div><label for="budget">Budget and currency (optional)</label><input id="budget" name="budget" maxlength="80"></div></div>
          <label for="monthly-output">Approximate monthly creative output (optional)</label><input id="monthly-output" name="monthlyOutput" maxlength="100" placeholder="e.g. 40 videos and 12 carousels per month">
          <div class="form-row"><div><label for="editors">Number of editors</label><input id="editors" name="editors" inputmode="numeric" maxlength="10"></div>
          <div><label for="brands">Number of client brands</label><input id="brands" name="brands" inputmode="numeric" maxlength="10"></div></div>
          <label for="context">Desired outcome</label><textarea id="context" name="context" rows="2" maxlength="800"></textarea></fieldset>
          <div hidden><label for="company-site">Company website</label><input id="company-site" name="website" maxlength="200" tabindex="-1" autocomplete="off"></div>
          <div class="actions">${settings.directEnquiry ? '<button type="submit" class="button primary" id="send-brief" disabled>Send enquiry</button>' : ''}
          ${settings.email ? '<button type="button" class="button ' + (settings.directEnquiry ? 'outline' : 'primary') + '" id="email-brief" disabled>Open email draft</button>' : ''}
          <button type="button" class="button ${settings.email || settings.directEnquiry ? 'outline' : 'primary'}" id="download-brief" disabled>Download your brief</button></div>
          <p class="small" id="brief-feedback" role="status"></p>
          <noscript><p>${settings.email ? 'You can send your project details using the email link alongside this form.' : 'Enable JavaScript to use this form.'}</p></noscript>
        </form>
      </div>
      <aside class="side-panel"><h2>What happens next?</h2>
      <p>We review the brief and discuss scope, approvals and pricing.</p>
      ${bookingLink}${emailLink}
      ${link('/pricing/', 'Compare packages and pricing')}</aside>
    </div></section>
    <script src="/assets/creative-enquiry.js?v=implementation" defer></script>`;
}

const servicePages = services.map((service) => ({
  path: servicePath(service.slug), title: service.title, heading: service.title, description: service.description,
  intro: service.summary, service, crumbs: serviceCrumb, crumbLabel: service.short,
  heroLink: link('/contact/', 'Discuss your workflow', 'button primary'), render: serviceDetail,
}));

const marketPages = markets.map((market) => ({
  path: marketPath(market.slug), title: 'Small Business Workflow Automation in ' + market.name,
  heading: 'Workflow automation in ' + market.name, description: market.description, intro: market.intro,
  crumbs: marketCrumb, crumbLabel: market.label ?? market.name, service: true, country: market.label ?? market.name,
  heroLink: link(sprintPath, 'Explore the ' + workflowSprintPrice + ' sprint', 'button primary'),
  render: (page) => marketDetail(page, market),
}));

const articlePages = articles.map((article) => ({
  path: articlePath(article.slug), title: article.title, heading: article.title, description: article.description,
  intro: article.summary, crumbs: insightCrumb, article, render: (page) => articleDetail(page, article),
}));

export const routes = [...fixed, ...offerPages, ...capabilityPages, ...servicePages, ...marketPages, ...articlePages];
export const notFound = {
  path: '/404/', title: 'Page not found', heading: 'We couldn’t find that page.',
  description: 'Find your way back to Timra’s services, workflow testing method or insights.',
  noindex: true, heroLink: link('/', 'Back to Timra', 'button primary'), render: (p) => intro(p),
};
