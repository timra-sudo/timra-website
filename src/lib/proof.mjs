import { link } from './html.mjs';

function workflowStill(name, alt) {
  return `<figure>
    <a href="/assets/${name}-1280.webp">
      <img src="/assets/${name}-640.webp"
        srcset="/assets/${name}-640.webp 640w, /assets/${name}-1280.webp 1280w"
        sizes="(max-width: 780px) 92vw, (max-width: 1200px) 46vw, 540px"
        width="1280" height="720" loading="lazy" decoding="async" alt="${alt}">
    </a>
  </figure>`;
}

export function contentSystemProof() {
  return `<section class="section content-proof" id="content-system" aria-labelledby="content-system-title">
    <div class="container">
      <div class="section-head">
        <div><p class="eyebrow"><i></i>Built and used by Timra</p><h2 id="content-system-title">One brief. Multiple formats.</h2></div>
        <p>See Timra’s ChatGPT and CapCut workflow for Reels, carousels, covers and Stories. An editor reviews each draft.</p>
      </div>
      <div class="proof-layout">
        <div class="proof-visual">
          ${workflowStill('timra-prompt-to-edit', 'Editing brief beside a CapCut timeline and a captioned presenter preview')}
          ${workflowStill('timra-first-cut-review', 'Presenter preview above a three-clip timeline marked ready for review')}
        </div>
        <div class="proof-summary">
          <div class="proof-timing" data-creative-benchmark>
            <p class="proof-label mono">Timra in-house test</p>
            <p class="proof-benchmark" aria-hidden="true"><strong data-creative-count>30</strong> creatives in 8 hours</p>
            <p class="sr-only">30 creatives in 8 hours.</p>
            <p>One editor, one AI workflow.</p>
          </div>
          <p class="eyebrow"><i></i>What your team gets</p>
          <ul class="proof-benefits">
            <li><span aria-hidden="true">&#8599;</span><div><strong>One shared brief</strong><p>Reuse the same hook and brand rules.</p></div></li>
            <li><span aria-hidden="true">&#8599;</span><div><strong>A first cut to review</strong><p>Start with cuts and captions in place.</p></div></li>
            <li><span aria-hidden="true">&#8599;</span><div><strong>A clean handoff</strong><p>Review the cut, cover and export checklist together.</p></div></li>
          </ul>
          ${link('/results/', 'See our workflow tests', 'text-link')}
          ${link('/contact/#enquiry', 'Discuss your creative system', 'text-link')}
        </div>
      </div>
    </div>
  </section>`;
}
