const menu = document.querySelector('.mobile-menu');

if (menu) {
  const toggle = menu.querySelector('summary');

  document.addEventListener('click', (event) => {
    if (!menu.open) return;
    if (!menu.contains(event.target) || event.target.closest('nav a')) menu.open = false;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    toggle.focus();
  });
}
