import { articles, services, markets, articlePath, marketPath, servicePath } from './catalog.mjs';
import { esc, link, intro, endCta, paragraphs, formatList } from './html.mjs';
import { home, serviceCards, marketLinks, articleCards } from './home.mjs';
import { creativePackages, pricingPage } from './conversion.mjs';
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
  return `${intro(page, 'Markets / ' + market.currency)}
    <section class="section"><div class="container detail-grid">
      <div class="prose"><h2>Where to start</h2>${market.advice.map(([title, body]) => `<h3>${esc(title)}</h3><p>${esc(body)}</p>`).join('')}</div>
      <aside class="side-panel"><p class="eyebrow"><i></i>7-Day Workflow Fix Sprint</p>
      <p class="price mono">${esc(market.price)}</p><p>One workflow, testing, documentation and a recorded handover. We disclose any software costs before we begin.</p>
      ${link(sprintPath, 'See what’s included')}</aside>
    </div></section>
    ${prose(`<h2>Explore a custom build</h2><p>Timra serves teams remotely with specialised agents, AI tools and connected automation.</p>${link('/services/', 'Explore our AI services')}`)}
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
  {
    path: '/', title: 'AI Creative Automation for Marketing Agencies', heading: 'Your business. Your own AI team.',
    description: 'Timra builds AI agents and creative automation for marketing agencies. Turn briefs and raw footage into branded campaigns, from ideation to verified publishing.',
    render: home,
  },
  {
    path: '/services/', title: 'Custom AI Development and Automation Services', heading: 'AI development and automation services',
    description: 'Explore custom AI agent development, AI tools and workflow automation. Choose one business task or connect several capabilities in a tailored build.',
    intro: 'Bring Timra a recurring task. We’ll help you decide whether a specialised agent, a custom tool or a connected workflow fits it best.',
    render: (p) => `${intro(p, 'Services')}<section class="section"><div class="container"><div class="section-head"><h2>What we build</h2></div>${capabilityCards()}</div></section><section class="section"><div class="container"><div class="section-head"><h2>Common workflows</h2></div>${serviceCards()}</div></section>
      ${prose(`<h2>One workflow in seven days</h2><p>The 7-Day Workflow Fix Sprint covers one fixed-scope build, testing and handover.</p>${link(sprintPath, 'Explore the sprint', 'button primary')}`)}${endCta()}`,
  },
  {
    path: sprintPath, title: '7-Day Workflow Fix Sprint', heading: '7-Day Workflow Fix Sprint',
    description: 'Get one small-business workflow built, tested and documented in seven days. Fixed scope with local pricing for South Africa, the UK and the US.',
    intro: 'Bring us one repetitive task. We’ll agree what success looks like, build the workflow and hand it over with a test record and a walkthrough.',
    service: true, crumbs: serviceCrumb, heroLink: link('/contact/', 'Discuss your workflow', 'button primary'),
    render: (p) => `${intro(p, 'Fixed-scope service')}
      <section class="section"><div class="container detail-grid">
        <div class="prose"><h2>What’s included</h2><ul><li>One agreed workflow with a manual baseline and acceptance checks.</li><li>A build in agreed tools and representative tests, including exceptions.</li><li>Written setup and operating notes, plus a recorded handover.</li><li>14 days of fixes for issues within the agreed scope.</li></ul>
        <h2>How the seven days work</h2><p>We agree scope, access and example inputs before scheduling the sprint. Then we build, test and review the results together before the workflow goes live.</p>
        <h2>Common questions</h2>${questionList([
          ['Do we need a new AI tool?', 'We start with your current systems. If we need a new subscription or usage-based service, we explain the cost and get agreement upfront.'],
          ['Can you automate more than one task?', 'The sprint covers one agreed workflow. If several processes need work, start with the one that has the clearest inputs and most predictable result.'],
          ['What if a workflow needs a person to approve it?', 'We put approval or exception handling into the workflow and show your team how to pause or review it.'],
        ])}</div>
        <aside class="side-panel"><p class="eyebrow"><i></i>Fixed pricing</p><h2>Your sprint</h2>
        <dl class="pricing">${markets.map((m) => `<div><dt><a href="${marketPath(m.slug)}">${esc(m.label ?? m.name)}</a></dt><dd class="mono">${esc(m.price)}</dd></div>`).join('')}</dl>
        <p>Any additional software or usage costs are agreed before the build.</p></aside>
      </div></section>${endCta()}`,
  },
  {
    path: '/method/', title: 'How Timra Tests AI Workflows', heading: 'Test it on a real Tuesday.',
    description: 'See how Timra measures manual work, tests workflow exceptions, records costs and makes pass or fail decisions for small-business automation.',
    intro: 'Every test starts with one business task, a manual baseline and a clear definition of what counts as a pass.',
    render: (p) => `${intro(p, 'Our method')}${prose(`
      <h2>Set the baseline</h2><p>Define the task, inputs, volume and accepted result. Measure the time people spend doing it by hand separately from the total elapsed time.</p>
      <h2>Test the same task with automation</h2><p>Use comparable examples. Track setup, software cost, approvals, corrections and failed cases. Check who sees an exception and what happens when a tool is unavailable.</p>
      <h2>Publish what happened</h2><p>A Timra test receipt reports the task, date, plan, sample size, timing, costs and the break point. A critical failure overrides a passing score.</p>
      <h2>How the Timra Score works</h2><p>Divide estimated monthly owner hands-on hours saved by verified monthly cost in US dollars. A score of 1.0 or greater is a pass when acceptance checks pass. From 0.5 to under 1.0 is borderline. Below 0.5 or a broken workflow fails.</p>
      <p>We publish the original currency and any conversion basis. We omit the score for zero-cost tests or when the inputs can’t be verified.</p>
      ${link('/scoreboard/', 'View the Timra Scoreboard')}`)}${endCta()}`,
  },
  {
    path: '/about/', title: 'About Timra', heading: 'Small-business automation with receipts.',
    description: 'Timra builds and tests custom AI agents, tools and workflows for small service businesses in South Africa, the UK and the US.',
    intro: 'Timra helps owners and operations leads choose where AI can help, then builds and tests the agents, tools and workflows their teams can use.',
    render: (p) => `${intro(p, 'About Timra')}<section class="section"><div class="container detail-grid">
      <div class="prose"><h2>Why Timra exists</h2><p>A polished demo can make a tool look ready. We want to know what happens when it gets a duplicate enquiry, an invoice marked paid or a handover with missing information.</p>
      <p>We focus on service businesses with one to twenty people. That’s where a single inbox or spreadsheet can quietly become someone’s second job.</p>
      <h2>How we work</h2><p>We measure the manual work, test a representative set of cases and keep a named person in charge of the exceptions. Each build comes with clear ownership and handover notes.</p>${link('/method/', 'Read our testing method')} ${link('/services/', 'Explore what Timra builds')}</div>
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
    intro: 'Practical guides for small teams that want to spend fewer hours on repeat admin.',
    render: (p) => `${intro(p, 'Guides')}<section class="section"><div class="container"><h2 class="sr-only">Latest guides</h2>${articleCards()}</div></section>`,
  },
  {
    path: '/scoreboard/', title: 'Timra Scoreboard: AI Workflow Tests', heading: 'Timra Scoreboard',
    description: 'Where Timra publishes dated AI workflow test results, including time saved, cost, sample size and what failed.',
    intro: 'Find out how AI tools perform on real small-business jobs. Each published receipt includes scope, cost, exceptions and a verdict.',
    noindex: true,
    render: (p) => `${intro(p, 'Tool Trial Tuesday')}${prose(`<h2>First receipts to come</h2><p>We’ll publish the first workflow results here once testing and review are complete.</p>${link('/method/', 'See how a test gets scored')}`)}`,
  },
  {
    path: '/resources/owner-hours-audit/', title: 'Free Owner Hours Audit', heading: 'The Owner Hours Audit',
    description: 'Download a free spreadsheet template to measure recurring admin hours and decide which small-business workflow to automate first.',
    intro: 'Find the admin task worth fixing first. List up to five routines and compare how often they happen, how long they take and how much review they need.',
    render: (p) => `${intro(p, 'Free worksheet')}${prose(`
      <h2>Run a quick audit</h2><ol><li>List up to five repetitive tasks the team completed this week.</li><li>Record a realistic number of runs per week and hands-on minutes per run.</li><li>Multiply runs by minutes and divide by 60. Record exceptions and who handles them.</li><li>Start with a high-time task that has stable rules and a clear outcome.</li></ol>
      <a class="button primary" href="/assets/owner-hours-audit.csv" download>Download the worksheet <span aria-hidden="true">↓</span></a>
      <p class="small">CSV template for Excel, Google Sheets or Numbers.</p>`)}`,
  },
  {
    path: '/contact/', title: 'Discuss Your Creative Automation Project', heading: 'What would you like to build?',
    description: 'Tell Timra what slows down your creative production, agency operations or other business workflows.',
    intro: 'Tell us where work gets held up and what you’d like to get done faster. We’ll use your brief to discuss a practical first step.',
    render: contact,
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
    render: (p) => `${intro(p)}${prose(`<h2>Test results and examples</h2><p>Timra labels illustrative workflows and distinguishes them from measured results. Published results name the task, date, tools and limits that apply.</p><h2>Commercial relationships</h2><p>We disclose relevant sponsorships and affiliate links next to the content involved. A commercial relationship does not buy a passing verdict.</p>${link('/method/', 'Timra’s testing method')}`)}`,
  },
];

function contact(page, settings) {
  const emailLink = settings.email ? link('mailto:' + settings.email, 'Email Timra') : '';
  const bookingLink = settings.booking ? link(settings.booking, 'Book your free 20-minute audit', 'button primary') : '';
  return `${intro(page, 'Project enquiry')}
    <section class="section" id="enquiry"><div class="container detail-grid">
      <div class="prose"><h2>Tell us about the work</h2>
        <p>Leave out customer records, passwords and private documents. ${link('/privacy/', 'How we handle your details')}</p>
        <form class="brief" id="brief-form" method="post" action="/api/enquiry" data-email="${esc(settings.email)}">
          <div id="custom-enquiry"><label for="project-type">Package or project type</label>
          <select id="project-type" name="projectType" required>
            <option value="creative">Creative production · Help me choose</option>
            ${creativePackages.map(({id, name}) => `<option value="${esc(id)}">${esc(name)}</option>`).join('')}
            <option value="ongoing-support">Ongoing Support</option>
            <option value="agency">Agency operations</option>
            <option value="other">Custom AI Automation</option>
          </select></div>
          <div class="form-row"><div><label for="name">Name</label><input id="name" name="name" autocomplete="name" maxlength="100" required></div>
          <div><label for="email">Work email address</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" required></div></div>
          <label for="business">Agency or business name</label><input id="business" name="business" autocomplete="organization" maxlength="150" required>
          <label for="business-website">Business website (optional)</label><input id="business-website" name="businessWebsite" type="url" autocomplete="url" maxlength="250" placeholder="https://">
          <label for="task">Main automation challenge</label>
          <textarea id="task" name="task" rows="4" maxlength="1200" placeholder="Example: Turn client briefs and raw footage into approved, published campaigns." required></textarea>
          <div class="form-row"><div><label for="software">Current tools or editing software (optional)</label><input id="software" name="software" maxlength="160"></div>
          <div><label for="budget">Budget and currency (optional)</label><input id="budget" name="budget" maxlength="80"></div></div>
          <label for="monthly-output">Approximate monthly creative output (optional)</label><input id="monthly-output" name="monthlyOutput" maxlength="100" placeholder="e.g. 40 videos and 12 carousels per month">
          <label for="context">Additional information (optional)</label><textarea id="context" name="context" rows="3" maxlength="800"></textarea>
          <div hidden><label for="company-site">Company website</label><input id="company-site" name="website" maxlength="200" tabindex="-1" autocomplete="off"></div>
          <div class="actions">${settings.directEnquiry ? '<button type="submit" class="button primary" id="send-brief" disabled>Send enquiry</button>' : ''}
          ${settings.email ? '<button type="button" class="button ' + (settings.directEnquiry ? 'outline' : 'primary') + '" id="email-brief" disabled>Open email draft</button>' : ''}
          <button type="button" class="button ${settings.email || settings.directEnquiry ? 'outline' : 'primary'}" id="download-brief" disabled>Download your brief</button></div>
          <p class="small" id="brief-feedback" role="status"></p>
          <noscript><p>${settings.email ? 'You can send your project details using the email link alongside this form.' : 'Enable JavaScript to use this form.'}</p></noscript>
        </form>
      </div>
      <aside class="side-panel"><h2>What happens next?</h2>
      <p>We review the task, the tools involved and which decisions need your team’s sign-off. If there’s a fit, we’ll discuss scope and pricing with you.</p>
      ${bookingLink}${emailLink}
      ${link('/pricing/', 'Compare packages and pricing')}</aside>
    </div></section>
    <script src="/assets/creative-enquiry.js?v=packages" defer></script>`;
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
  heroLink: link(sprintPath, 'Explore the ' + market.price + ' sprint', 'button primary'),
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
