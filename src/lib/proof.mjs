import { link } from './html.mjs';

function workflowStill(name, alt, caption) {
  return `<figure>
    <a href="/assets/${name}-1280.webp">
      <img src="/assets/${name}-640.webp"
        srcset="/assets/${name}-640.webp 640w, /assets/${name}-1280.webp 1280w"
        sizes="(max-width: 780px) 92vw, (max-width: 1200px) 46vw, 540px"
        width="1280" height="720" loading="lazy" decoding="async" alt="${alt}">
    </a>
    <figcaption>${caption}</figcaption>
  </figure>`;
}

export function contentSystemProof() {
  return `<section class="section content-proof" id="content-system" aria-labelledby="content-system-title">
    <div class="container">
      <div class="section-head">
        <div><p class="eyebrow"><i></i>Built and used by Timra</p><h2 id="content-system-title">One workflow for short-form content.</h2></div>
        <p>Timra built a production system with ChatGPT and CapCut. A shared brief guides Reels, carousels, Reel covers and Stories, with a review step before publishing.</p>
      </div>
      <div class="proof-layout">
        <div class="proof-visual">
          ${workflowStill('timra-prompt-to-edit', 'Editing brief beside a CapCut timeline and a captioned presenter preview', 'Workflow illustration · From prompt to edit')}
          ${workflowStill('timra-first-cut-review', 'Presenter preview above a three-clip timeline marked ready for review', 'Workflow illustration · Reviewing the first cut')}
        </div>
        <div class="proof-summary">
          <p class="eyebrow"><i></i>What it cuts</p>
          <ul class="proof-benefits">
            <li><span aria-hidden="true">&#8599;</span><div><strong>Less repeated briefing</strong><p>Carry the hook, audience and brand rules across formats.</p></div></li>
            <li><span aria-hidden="true">&#8599;</span><div><strong>Less first-pass editing</strong><p>Hand off a structured edit with cuts and captions ready for review.</p></div></li>
            <li><span aria-hidden="true">&#8599;</span><div><strong>Fewer disconnected handoffs</strong><p>Keep the edit, cover and export checklist together for final approval.</p></div></li>
          </ul>
          <aside class="proof-timing">
            <p class="proof-label mono">Illustrative time-saving example</p>
            <p class="proof-number"><span aria-hidden="true">&#8593;</span> 1 hour back per week</p>
            <p>If you save 15 minutes on each of four posts, you get one hour back. Actual savings depend on the footage, revisions and review.</p>
          </aside>
          ${link('/contact/', 'Discuss your content workflow', 'text-link')}
        </div>
      </div>
    </div>
  </section>`;
}
