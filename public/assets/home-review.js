const desktop = window.matchMedia('(min-width: 861px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function enhanceWorkflowStory() {
  const board = document.querySelector('[data-story-board]');
  const output = board.querySelector('[data-story-output]');
  const steps = [...document.querySelectorAll('[data-story-step]')];

  let frame = 0;
  steps[0].setAttribute('data-active', '');

  function updateStage() {
    frame = 0;
    if (!desktop.matches || reducedMotion.matches) return;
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

function enhanceDepartments() {
  const showcase = document.querySelector('[data-departments]');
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
  const manual = document.querySelector('[data-demo-play]');
  manual.hidden = !reducedMotion.matches;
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
    if (!visible || !playOnReturn || reducedMotion.matches || !video.paused) return;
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
  reducedMotion.addEventListener('change', () => {
    manual.hidden = !reducedMotion.matches;
    if (reducedMotion.matches && autoStarted) {
      video.pause();
      autoStarted = false;
    } else {
      updatePlayback();
    }
  });
}

enhanceDepartments();
if ('IntersectionObserver' in window) {
  enhanceWorkflowStory();
  enhanceDemoPlayback();
}
