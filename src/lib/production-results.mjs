import { esc, link } from './html.mjs';

export const productionHeadline = '50+ creatives. 8 hours. One AI-powered workflow.';

export function productionBenchmark(compact = false) {
  const heading = compact ? 'h2' : 'h1';
  return `<section class="section production-benchmark${compact ? ' production-benchmark-light' : ''}" aria-labelledby="production-benchmark-title">
    <div class="container split-section">
      <div>
        <p class="eyebrow"><i></i>Founder-tested production</p>
        <${heading} id="production-benchmark-title" class="production-result-title" data-creative-benchmark>
          <span class="sr-only">${productionHeadline}</span>
          <span aria-hidden="true"><em><span data-creative-count>50</span>+ creatives.</em> <span class="production-result-time">8 hours.</span> One AI-powered workflow.</span>
        </${heading}>
      </div>
      <div class="production-result-copy">
        <p>One editor produced 50+ conversion-focused pieces in a working day using the AI workflow Timra’s founder uses in his editing work.</p>
        ${compact ? '' : `<p class="production-result-note">Output depends on the footage, assets and ideas ready to use, plus how complex the edits are. This measures production volume. Campaign performance is measured separately.</p>`}
        ${compact
          ? link('/results/', 'See the production results')
          : link('/pricing/', 'See what your team gets', 'button primary')}
      </div>
    </div>
  </section>`;
}

const responsibilities = [
  ['Timra', 'Builds and tests the system', 'We configure the agents and skills, connect the agreed tools, and refine the workflow with your team.'],
  ['Your AI team', 'Does the repeat work', 'Your agents can research, plan, script, prepare edits, build graphics, write captions and create variations.'],
  ['Your human team', 'Keeps creative control', 'Share your brand kit, assets and footage. Give a short brief, review the work, make final edits and approve campaigns.'],
];

export function productionResponsibilities() {
  return `<section class="section" aria-labelledby="production-roles-title"><div class="container">
    <div class="section-head"><h2 id="production-roles-title">We build it. You prompt it.</h2><p>Your AI team does the heavy lifting.</p></div>
    <div class="cards">${responsibilities.map(([role, heading, copy]) => `<article class="service-card">
      <p class="eyebrow"><i></i>${esc(role)}</p>
      <h3>${esc(heading)}</h3><p>${esc(copy)}</p>
    </article>`).join('')}</div>
  </div></section>`;
}
