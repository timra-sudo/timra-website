import { bookingLink, esc, link } from './html.mjs';

const icons = {
  brief: 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h4',
  footage: 'M4 6h12v12H4zM16 10l4-3v10l-4-3',
  brand: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
  assets: 'M3 6h7l2 2h9v12H3zM7 15l3-3 4 4 2-2 3 3',
  target: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zM12 8a4 4 0 1 0 4 4M12 12l8-8',
  research: 'M10.5 17.5a7 7 0 1 1 7-7 7 7 0 0 1-7 7zM16 16l5 5',
  strategy: 'M12 3l2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8z',
  writing: 'M5 4h14v16H5zM8 8h8M8 12h5M8 16h7',
  design: 'M4 4h16v16H4zM4 15l6-5 4 4 6-7',
  editing: 'M3 8h18v11H3zM3 8l-1-4 17-2 1 4M9 11l5 2.5L9 16z',
  quality: 'M12 3l8 3v6c0 4-3 7-8 10-5-3-8-6-8-10V6zM8 12l3 3 5-6',
  publishing: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h2M13 14h3M8 17h2',
  audio: 'M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4',
  reel: 'M7 2h10v20H7zM10 9l4 3-4 3z',
  carousel: 'M3 8h3v13H3zM8 6h3v13H8zM13 3h8v14h-8z',
  story: 'M7 3h10v18H7zM9 5h6M10 16h4',
  batch: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  check: 'M5 12l5 5L19 7',
  minus: 'M5 12h14',
};

function glyph(name) {
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}

// Reuse the existing Timra sprite files. Adjacent platform names carry the accessible label.
const toolNames = {openai: 'ChatGPT / Codex', claude: 'Claude / Claude Code', drive: 'Google Drive', sheets: 'Google Sheets', higgsfield: 'Higgsfield', remotion: 'Remotion', capcut: 'CapCut', canva: 'Canva', meta: 'Meta Ads Manager', elevenlabs: 'ElevenLabs', instagram: 'Instagram', facebook: 'Facebook'};
function brandMark(tool, named = false) {
  return `<span class="sd-mark" data-sd-tool="${tool}" ${named ? `role="img" title="${toolNames[tool]}" aria-label="${toolNames[tool]}"` : 'aria-hidden="true"'}></span>`;
}

const inputs = [
  ['brief', 'Client idea'],
  ['footage', 'Raw footage'],
  ['brand', 'Brand guidelines'],
  ['assets', 'Creative assets'],
  ['target', 'Campaign goals'],
];
const specialists = [
  ['research', 'Research', ['drive']],
  ['strategy', 'Strategy', ['openai', 'claude']],
  ['writing', 'Scriptwriting', ['openai']],
  ['design', 'Creative direction', ['higgsfield']],
  ['editing', 'Video editing', ['capcut', 'remotion']],
  ['design', 'Design', ['canva']],
  ['quality', 'Quality checks', []],
  ['publishing', 'Publishing & reporting', ['meta', 'sheets']],
];
const toolOptions = [
  ['drive','Google Drive'], ['sheets','Google Sheets'], ['higgsfield','Higgsfield'],
  ['capcut','CapCut'], ['remotion','Remotion'], ['canva','Canva'],
  ['meta','Meta Ads Manager'], ['elevenlabs','ElevenLabs'],
  ['facebook','Facebook'], ['instagram','Instagram'],
];
const outputs = [
  ['reel', 'Reels'],
  ['editing', 'Video ads'],
  ['carousel', 'Carousels'],
  ['design', 'Reel covers'],
  ['story', 'Stories'],
  ['batch', 'Ad variations'],
];

export function ecosystemSection() {
  return `<section class="section sd-ecosystem" id="how-it-works" aria-labelledby="sd-ecosystem-title">
    <div class="container">
      <div class="section-head sd-head">
        <div><p class="eyebrow"><i></i>Inside your AI system</p><h2 id="sd-ecosystem-title">One idea. A whole team at work.</h2></div>
        <p>Timra connects the tools and teaches the AI team how to work for your brand. Give it a task, review the output and decide what goes live.</p>
      </div>
      <div class="sd-map" aria-label="Example creative workflow">
        <div class="sd-map-top"><span>Example creative system</span><span class="sd-map-direction" aria-hidden="true">Input <b>→</b> Production <b>→</b> Output</span></div>
        <div class="sd-map-grid">
          <div class="sd-stage sd-input-stage">
            <h3>Share your inputs</h3>
            <ul class="sd-inputs">${inputs.map(([mark,label]) => `<li><span class="sd-glyph">${glyph(mark)}</span><span>${esc(label)}</span></li>`).join('')}</ul>
          </div>
          <div class="sd-wire sd-wire-first" aria-hidden="true"><i></i></div>
          <div class="sd-stage sd-core">
            <div class="sd-core-top">
              <p class="sd-core-label">Your AI environment</p>
              <div class="sd-platforms">
                <div>${brandMark('openai')}<strong>ChatGPT / Codex</strong></div>
                <span>or</span>
                <div>${brandMark('claude')}<strong>Claude / Claude Code</strong></div>
              </div>
              <div class="sd-context"><span>Brand context</span><span>Custom skills</span><span>Workflow rules</span></div>
            </div>
            <div class="sd-hub-wire" aria-hidden="true"><i></i></div>
            <div class="sd-specialists">
              <h3>Your specialist agents</h3>
              <ul>${specialists.map(([mark,label,tools]) => `<li>
                <span class="sd-role-icon">${glyph(mark)}</span><strong>${esc(label)}</strong>
                ${tools.length ? `<span class="sd-role-tools">${tools.map(tool => brandMark(tool,true)).join('')}</span>` : ''}
              </li>`).join('')}</ul>
            </div>
          </div>
          <div class="sd-wire sd-wire-final" aria-hidden="true"><i></i></div>
          <div class="sd-stage sd-output-stage">
            <div class="sd-approval">
              <span class="sd-approval-icon">${glyph('check')}</span>
              <div><h3>You approve</h3><p>Human review before publishing or launch</p></div>
            </div>
            <div class="sd-output-wire" aria-hidden="true"><i></i></div>
            <h3>Ready-to-use creative</h3>
            <ul class="sd-outputs">${outputs.map(([mark,label])=>`<li><span class="sd-glyph">${glyph(mark)}</span><span>${esc(label)}</span></li>`).join('')}</ul>
          </div>
        </div>
        <div class="sd-tool-dock"><span class="sd-tool-dock-label">Example production tools</span><ul aria-label="Production tools shown for this example">${toolOptions.map(([tool,name]) => `<li>${brandMark(tool)}<span>${esc(name)}</span></li>`).join('')}</ul></div>
        <div class="sd-map-footer"><p>Tools shown are examples. Connections, subscriptions and outputs depend on your agreed setup and permissions.</p>${link('/services/', 'Explore My Workflow Options', 'text-link')}</div>
      </div>
    </div>
  </section>`;
}

const comparison = [
  ['Generic AI instructions', 'Customised to your business'],
  ['Self-installation', 'Done-for-you implementation'],
  ['Individual, disconnected agents', 'Connected AI workflows'],
  ['Repetitive prompting', 'Reusable production processes'],
  ['Manual troubleshooting', 'Professional support options'],
  ['Output quality depends on your setup', 'Built-in quality checks'],
  ['Generic brand understanding', 'Your brand, audience and objectives'],
  ['Access to AI technology', 'Systems designed for business outcomes'],
  ['You figure out the process', 'We build, test and guide you through it'],
];

export function differentiationSection() {
  return `<section class="section sd-difference" id="why-timra" aria-labelledby="sd-difference-title">
    <div class="container">
      <div class="section-head">
        <div><p class="eyebrow"><i></i>Why Timra</p><h2 id="sd-difference-title">Free AI agents.<br>Real AI systems.</h2></div>
        <div class="sd-difference-intro"><p>Free AI resources can be useful. Getting them to work together, understand your brand and consistently produce useful results is the hard part.</p><p>That's where Timra comes in.</p></div>
      </div>
      <div class="sd-comparison">
        <table>
          <caption class="sr-only">Compare a typical self-installed AI agent collection with a custom Timra AI team</caption>
          <thead><tr>
            <th scope="col"><span class="sd-col-symbol" aria-hidden="true">${glyph('minus')}</span><span>DIY AI agent collection</span></th>
            <th scope="col"><span class="sd-col-symbol" aria-hidden="true">${glyph('check')}</span><span>Timra AI team</span></th>
          </tr></thead>
          <tbody>${comparison.map(([diy, timra]) => `<tr>
            <td><span class="sd-row-icon">${glyph('minus')}</span><span>${esc(diy)}</span></td>
            <td><span class="sd-row-icon">${glyph('check')}</span><span>${esc(timra)}</span></td>
          </tr>`).join('')}</tbody>
        </table>
        <div class="sd-compare-footer">
          <h3>Stop collecting AI agents. Start putting them to work.</h3>
          ${bookingLink('Build My AI Team', 'button primary')}
        </div>
      </div>
    </div>
  </section>`;
}
