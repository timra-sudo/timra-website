// Keep native scrolling. Change only the visual cue as a decision enters view.
const features = document.querySelectorAll('.ts-feature');
if ('IntersectionObserver' in window) {
  const native = CSS.supports('animation-timeline: view()');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const row = entry.target;
      const section = row.closest('.ts-feature');
      const labels = section.querySelectorAll('.ts-art span');
      const steps = [...section.querySelectorAll('.ts-step')];
      const index = steps.indexOf(row);
      steps.forEach(step => step.classList.toggle('current', step === row));
      labels.forEach((label, n) => label.classList.toggle('current', n === index));
      if (!native) row.animate([{transform:'translateY(7px)'},{transform:'none'}], {duration:350});
    }
  }, {rootMargin:'-15% 0px -30% 0px'});
  features.forEach(section => section.querySelectorAll('.ts-step').forEach(step=>observer.observe(step)));
}

// Let visitors follow the content-specific workflow without leaving the page.
const organic = document.querySelector('#content-production');
const picker = organic?.querySelector('.ts-format-picker');
if (picker) {
  const updateFormat = (announce = false) => {
    const choice = picker.querySelector('input:checked');
    if (!choice) return;
    for (const stage of ['writing', 'production']) {
      const card = organic.querySelector(`[data-format-stage="${stage}"]`);
      card.querySelector('h3').textContent = choice.dataset[`${stage}Title`];
      card.querySelector('p').textContent = choice.dataset[`${stage}Body`];
    }
    organic.querySelectorAll('[data-tool-format]').forEach(list => {
      list.hidden = list.dataset.toolFormat !== choice.value;
    });
    if (announce) {
      picker.querySelector('[role="status"]').textContent =
        `${choice.closest('label').querySelector('strong').textContent} selected. The writing and creation steps have been updated.`;
    }
  };
  picker.disabled = false;
  picker.addEventListener('change', () => updateFormat(true));
  updateFormat();
}

// Keep the selector's graphics moving on every screen size, only while in view.
const catalog = document.querySelector('#service-catalog');
if (catalog && 'IntersectionObserver' in window) {
  catalog.classList.add('ts-selector-observed');
  const selectorObserver = new IntersectionObserver(([entry]) => {
    catalog.classList.toggle('ts-selector-visible', entry.isIntersecting);
    if (entry.isIntersecting) catalog.classList.add('ts-selector-seen');
  }, {threshold:0});
  selectorObserver.observe(catalog);
}
