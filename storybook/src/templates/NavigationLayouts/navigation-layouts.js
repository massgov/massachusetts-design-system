import { initMainMenu } from '@massds/mds-components/main-menu.js';

export function initNavigationLayout(layout) {
  const cleanupMenu = initMainMenu(layout);
  const trigger = layout.querySelector('.mds-utility-nav__button--menu');
  if (!trigger) return cleanupMenu;

  const label = trigger.querySelector('.mds-button__label');
  const menu = layout.querySelector('[data-mds-main-menu]');
  const doc = layout.ownerDocument;
  const abort = new doc.defaultView.AbortController();
  const { signal } = abort;

  function setOpen(open) {
    trigger.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close' : 'Menu';
    menu.hidden = !open;
  }

  trigger.addEventListener('click', () => {
    const open = menu.hidden;
    setOpen(open);
    if (open) menu.querySelector('.mds-main-menu__parent')?.focus();
  }, { signal });

  doc.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.key !== 'Escape' || menu.hidden) return;
    if (event.target !== trigger && !menu.contains(event.target)) return;
    event.preventDefault();
    setOpen(false);
    trigger.focus();
  }, { signal });

  return () => {
    abort.abort();
    setOpen(false);
    cleanupMenu();
  };
}
