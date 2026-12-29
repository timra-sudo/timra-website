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
      const index = [...section.querySelectorAll('.ts-step')].indexOf(row);
      labels.forEach((label, n) => label.classList.toggle('current', n === index));
      if (!native) row.animate([{transform:'translateX(-14px)'},{transform:'none'}], {duration:350});
    }
  }, {rootMargin:'-15% 0px -30% 0px'});
  features.forEach(section => section.querySelectorAll('.ts-step').forEach(step=>observer.observe(step)));
}
