const stages = [
  { name: 'Atlas', task: 'Strategy', detail: 'Find the audience and campaign angle.', icon: 'target' },
  { name: 'Nova', task: 'Creative', detail: 'Draft Reels, carousels and ads.', icon: 'spark' },
  { name: 'Orbit', task: 'Planning', detail: 'Sequence the content across seven days.', icon: 'calendar' },
];

const icon = name => `<span class="pg-icon pg-icon--${name}" aria-hidden="true"></span>`;
const outputs = [
  ['play', 'Reels', 'Scripts & hooks'],
  ['layers', 'Carousels', 'Slide outlines'],
  ['arrow', 'Paid ads', 'Angles & copy'],
];

export const playgroundPage = {
  path: '/playground/',
  title: 'Timra Playground | AI Content Campaign Builder',
  heading: 'One prompt. An entire campaign.',
  description: 'Turn a marketing brief into Reel scripts, carousel outlines, paid ads and a seven-day content calendar with the Timra AI content campaign builder.',
  render: () => `
    <link rel="stylesheet" href="/assets/campaign.css">
    <section class="pg-hero">
      <div class="container pg-hero-inner">
        <div class="pg-intro">
          <p class="eyebrow">Timra Playground</p>
          <h1>One prompt.<br><em>An entire campaign.</em></h1>
          <p class="pg-lede">Turn a client brief into ready-to-review creative and a seven-day content plan.</p>
          <a href="#campaign-brief" class="button primary">Build a campaign ${icon('down')}</a>
        </div>
        <div class="pg-visual" aria-hidden="true">
          <div class="pg-visual-head"><span><i></i><i></i><i></i></span><span>Campaign builder</span></div>
          <div class="pg-diagram">
            <div class="pg-brief-node">${icon('brief')} Client brief <span>→</span></div>
            <div class="pg-hub"><span class="pg-ring"></span><span class="pg-core">${icon('spark')}</span></div>
            <div class="pg-output-stack">
              ${outputs.map(([mark,label,note]) => `<div class="pg-output">${icon(mark)}<span><b>${label}</b><small>${note}</small></span></div>`).join('')}
            </div>
          </div>
          <div class="pg-week">
            ${icon('calendar')}<span>Seven-day calendar</span>
            <div class="pg-days">${Array.from({length: 7}, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
          </div>
        </div>
      </div>
    </section>
    <section class="pg-workspace" aria-labelledby="campaign-workspace-title">
      <div class="container">
        <div class="pg-workspace-grid">
          <form id="campaign-form" class="pg-panel">
            <h2 id="campaign-workspace-title">${icon('brief')} Campaign brief</h2>
            <div class="pg-field-head">
              <label for="campaign-brief">Your brief</label>
              <button type="button" class="pg-sample" id="campaign-sample">Use an example</button>
            </div>
            <textarea id="campaign-brief" aria-describedby="campaign-privacy" required minlength="20" maxlength="1500" rows="5" placeholder="Tell us what you’re launching, who it’s for and what you want them to do."></textarea>
            <div class="pg-form-foot">
              <small id="campaign-privacy">Use a public brief. Cloudflare Workers AI processes the text.</small>
              <button type="submit" class="button primary">${icon('spark')} Run workflow</button>
            </div>
          </form>
          <aside class="pg-panel pg-workflow" aria-labelledby="campaign-workflow-title">
            <h2 id="campaign-workflow-title">${icon('layers')} Your workflow</h2>
            <p>One AI model works through three stages.</p>
            <ol id="campaign-agents">
              ${stages.map(({name,task,detail,icon:mark}) => `<li>
                ${icon(mark)}
                <div><strong>${name}</strong> <span class="pg-task">${task}</span><p>${detail}</p></div>
                <small class="pg-stage-status">Waiting</small>
              </li>`).join('')}
            </ol>
          </aside>
        </div>
        <p id="campaign-status" class="pg-status" role="status"></p>
        <section id="campaign-results" aria-labelledby="campaign-results-title" hidden>
          <div class="pg-results-head">
            <h2 id="campaign-results-title">Your campaign</h2>
            <button id="campaign-download" class="button outline">${icon('down')} Download campaign CSV</button>
          </div>
          <div id="campaign-assets"></div>
          <div class="pg-cta">
            <h2>Imagine this built around your entire agency.</h2>
            <a class="button primary" href="/contact/#enquiry">Get your own AI system ${icon('arrow')}</a>
          </div>
        </section>
      </div>
    </section>
    <script src="/assets/campaign.js" defer></script>`,
};
