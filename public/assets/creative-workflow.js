const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 861px)');

function enhanceWorkflowStory() {
  const board = document.querySelector('[data-story-board]');
  if (!board) return;
  const output = board.querySelector('[data-story-output]');
  const steps = [...document.querySelectorAll('[data-story-step]')];

  let frame = 0;
  steps[0].setAttribute('data-active', '');

  function updateStage() {
    frame = 0;
    if (!desktop.matches) return;
    const readingLine = window.innerHeight * 0.56;
    const index = Math.max(0, steps.findLastIndex((step) => step.getBoundingClientRect().top <= readingLine));
    if (board.dataset.stage === String(index)) return;
    board.dataset.stage = index;
    output.textContent = steps[index].dataset.output;
    steps.forEach((step, position) => step.toggleAttribute('data-active', index === position));
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateStage);
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate);
      scheduleUpdate();
    } else {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    }
  });
  observer.observe(board.closest('.story-grid'));
}

function enhanceCreativeReveals() {
  const elements = document.querySelectorAll('[data-campaign-flow], [data-production-phase], [data-creative-benchmark]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({isIntersecting, target}) => {
      if (!isIntersecting) return;
      target.classList.add('has-entered');
      observer.unobserve(target);
      const counter = target.querySelector('[data-creative-count]');
      if (counter && !reducedMotion.matches) {
        const total = Number(counter.textContent);
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / 750, 1);
          counter.textContent = Math.round(total * (1 - (1 - progress) ** 3));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    });
  }, { threshold: 0.2 });
  elements.forEach(element => observer.observe(element));
}

function enhanceDepartments() {
  const showcase = document.querySelector('[data-departments]');
  if (!showcase) return;
  const tabList = showcase.querySelector('[data-department-tabs]');
  const tabs = [...tabList.querySelectorAll('a')];
  const panels = [...showcase.querySelectorAll('[data-department-panel]')];

  function select(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Departments');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;

    tab.addEventListener('click', (event) => {
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown', (event) => {
      const destination = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (event.key === ' ') {
        event.preventDefault();
        select(index);
        return;
      }
      if (destination === undefined) return;
      event.preventDefault();
      select(destination, true);
    });
  });
  const deepLink = panels.findIndex((panel) => '#' + panel.id === window.location.hash);
  select(Math.max(0, deepLink));
}

function enhanceDemoPlayback() {
  const video = document.querySelector('.automation-demo video');
  if (!video) return;
  const manual = document.querySelector('[data-demo-play]');
  manual.addEventListener('click', () => {
    if (video.paused) {
      autoStarted = false;
      playOnReturn = false;
      video.play().catch(() => {
        manual.textContent = 'Retry demo playback';
      });
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', () => { manual.textContent = 'Pause demo'; });
  video.addEventListener('pause', () => { manual.textContent = 'Play demo'; });
  let playOnReturn = true;
  let visible = false;
  let autoStarted = false;

  function updatePlayback() {
    if (reducedMotion.matches || !visible || !playOnReturn || !video.paused) return;
    autoStarted = true;
    video.play().catch(() => {
      autoStarted = false;
      manual.hidden = false;
    });
  }

  const observer = new IntersectionObserver(([entry]) => {
    const inView = entry.intersectionRatio >= 0.25;
    if (visible === inView) return;
    visible = inView;
    if (visible) updatePlayback();
    else if (autoStarted) {
      playOnReturn = !video.paused;
      video.pause();
    }
  }, { threshold: 0.25 });
  observer.observe(video);

}

function enhanceReportDemo() {
  const panel = document.querySelector('[data-hero-demo]');
  if (!panel) return;
  const counts = panel.dataset.enquiries.split(',').map(Number);
  const button = panel.querySelector('[data-run-report]');
  const download = panel.querySelector('[data-report-download]');
  const result = panel.querySelector('[data-enquiry-total]');
  const status = panel.querySelector('[data-report-status]');
  let reportUrl;

  button.addEventListener('click', () => {
    const total = counts.reduce((sum, count) => sum + count, 0);
    const brief = [
      'Ledger | Weekly enquiries', '',
      ...counts.map((count, index) => `Sample row ${index + 1}: ${count}`),
      '', `Total: ${total} enquiries`,
      'Suggested filing folder: Weekly Reports',
      'Generated from sample data for the Timra demo.',
    ];
    const documentBody = '{\\rtf1\\ansi ' + brief.join('\\par\n') + '}';
    if (reportUrl) URL.revokeObjectURL(reportUrl);
    reportUrl = URL.createObjectURL(new Blob([documentBody], { type: 'application/rtf' }));
    result.textContent = `${total} enquiries counted`;
    download.href = reportUrl;
    download.hidden = false;
    status.textContent = `Sample complete. ${total} enquiries counted. Brief ready to download.`;
    panel.querySelectorAll('.workflow-steps li').forEach(row => {
      row.animate([{ translate: '0 4px', opacity: .65 }, { translate: '0 0', opacity: 1 }], { duration: 280 });
    });
  });
  panel.querySelector('.demo-actions').hidden = false;
}

enhanceReportDemo();

enhanceDepartments();
if ('IntersectionObserver' in window) {
  enhanceCreativeReveals();
  enhanceWorkflowStory();
  enhanceDemoPlayback();
}

function enhanceClientWorkspace() {
  const demo = document.querySelector('[data-workspace-demo]');
  if (!demo) return;
  const steps = [...demo.querySelectorAll('[data-workspace-step]')];
  const panels = [...demo.querySelectorAll('[data-workspace-panel]')];
  const run = demo.querySelector('[data-workspace-run]');
  const status = demo.querySelector('[data-workspace-status]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pending;

  function show(index) {
    steps.forEach((step, i) => {
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      panels[i].hidden = i !== index;
    });
    status.textContent = steps[index].textContent;
  }

  steps.forEach((step, i) => step.addEventListener('click', () => {
    clearTimeout(pending);
    delete demo.dataset.running;
    show(i);
  }));

  run.addEventListener('click', () => {
    if (reduceMotion.matches) {
      show(4);
      steps[4].focus();
      return;
    }
    demo.dataset.running = '';
    show(3);
    steps[3].focus();
    pending = setTimeout(() => {
      const shouldMoveFocus = document.activeElement === steps[3];
      delete demo.dataset.running;
      show(4);
      if (shouldMoveFocus) steps[4].focus();
    }, 1300);
  });

  show(2);
  demo.querySelector('.workspace-steps').hidden = false;
  run.hidden = false;
  demo.classList.add('is-interactive');
}

enhanceClientWorkspace();
