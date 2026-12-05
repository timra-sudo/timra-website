import { link } from './html.mjs';

export function contentSystemProof() {
  return `<section class="section editable-campaign" id="content-system" aria-labelledby="content-system-title">
    <div class="container">
      <div class="section-head editable-campaign-head">
        <div><h2 id="content-system-title">Built to convert. Easy to edit.</h2></div>
        <p>Review the FORMA campaign and make changes in the tools your team already uses.</p>
      </div>
      <figure class="editable-campaign-visual">
        <a href="/assets/forma-editable-campaign-capcut-canva-1280.webp" target="_blank" rel="noopener" aria-label="Open the FORMA editing illustration in a new tab">
          <img src="/assets/forma-editable-campaign-capcut-canva-640.webp"
            srcset="/assets/forma-editable-campaign-capcut-canva-640.webp 640w, /assets/forma-editable-campaign-capcut-canva-1280.webp 1280w"
            sizes="(max-width: 720px) calc(100vw - 32px), (max-width: 1320px) calc(100vw - 80px), 1240px"
            width="1280" height="724" loading="lazy" decoding="async"
            alt="Illustrative FORMA campaign handoff with an editable CapCut Reel timeline beside a Canva carousel with selected text layers">
        </a>
        <figcaption><span>Illustrative FORMA editing view</span>${link('/results/', 'See our workflow tests', 'text-link')}</figcaption>
      </figure>
      <div class="editable-campaign-tools">
        <article><h3>CapCut</h3><p>Adjust the cuts, captions and timing on your Reels.</p></article>
        <article><h3>Canva</h3><p>Update the text, images and layouts on your carousels and ads.</p></article>
      </div>
    </div>
  </section>`;
}
