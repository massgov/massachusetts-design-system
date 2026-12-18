const menuCleanups = new WeakMap();

/** Initialize menus within root, including root itself, and return their cleanup. */
export function initMainMenu(root = document) {
  const navs = [...root.querySelectorAll('[data-mds-main-menu]')];
  if (root.matches?.('[data-mds-main-menu]')) navs.unshift(root);
  const cleanups = [];

  for (const nav of navs) {
    const existingCleanup = menuCleanups.get(nav);
    if (existingCleanup) {
      cleanups.push(existingCleanup);
      continue;
    }
    const doc = nav.ownerDocument;
    const win = doc.defaultView;
    const abort = new win.AbortController();
    const { signal } = abort;
    const media = win.matchMedia('(max-width: 768px)');
    const hover = win.matchMedia('(hover: hover)');
    const reducedMotion = win.matchMedia('(prefers-reduced-motion: reduce)');
    const submenuAnimations = new Map();
    const hoverOpened = new WeakSet();
    const buttons = [...nav.querySelectorAll('.mds-main-menu__parent[aria-controls]')];
    const initialStates = buttons.map(button => button.getAttribute('aria-expanded') === 'true');
    let keyboard = false;
    const stacked = () => nav.classList.contains('mds-main-menu--stacked') || media.matches;

    function setExpanded(button, expanded, animate = true) {
      const submenu = button.nextElementSibling;
      if (!expanded) hoverOpened.delete(button);
      if (animate && button.getAttribute('aria-expanded') === String(expanded)) return;

      const styles = win.getComputedStyle(submenu);
      const start = submenu.hidden
        ? { height: '0px', paddingBlock: '0px', opacity: 0, overflow: 'hidden' }
        : { height: `${submenu.getBoundingClientRect().height}px`, paddingBlock: styles.paddingBlock, opacity: styles.opacity, overflow: 'hidden' };
      const previousAnimation = submenuAnimations.get(submenu);
      if (previousAnimation) {
        previousAnimation.onfinish = null;
        previousAnimation.cancel();
        submenuAnimations.delete(submenu);
      }
      button.setAttribute('aria-expanded', String(expanded));
      submenu.inert = !expanded;

      if (!animate || !stacked() || reducedMotion.matches || !submenu.animate) {
        submenu.hidden = !expanded;
        return;
      }

      submenu.hidden = false;
      const end = expanded
        ? { height: `${submenu.getBoundingClientRect().height}px`, paddingBlock: win.getComputedStyle(submenu).paddingBlock, opacity: 1, overflow: 'hidden' }
        : { height: '0px', paddingBlock: '0px', opacity: 0, overflow: 'hidden' };
      const animation = submenu.animate([start, end], { duration: 200, easing: 'ease-in' });
      submenuAnimations.set(submenu, animation);
      animation.onfinish = () => {
        submenu.hidden = !expanded;
        submenuAnimations.delete(submenu);
      };
    }

    function closeOthers(except) {
      for (const button of buttons) if (button !== except) setExpanded(button, false);
    }

    function open(button, fromHover = false) {
      const wasExpanded = button.getAttribute('aria-expanded') === 'true';
      closeOthers(button);
      setExpanded(button, true);
      if (!fromHover) hoverOpened.delete(button);
      else if (!wasExpanded) hoverOpened.add(button);
      const submenu = button.nextElementSibling;
      submenu.style.removeProperty('inset-inline-start');
      submenu.style.removeProperty('inset-inline-end');
      if (!stacked() && submenu.getBoundingClientRect().right > win.innerWidth) {
        submenu.style.insetInlineStart = 'auto';
        submenu.style.insetInlineEnd = '0';
      }
    }

    nav.addEventListener('click', event => {
      const button = event.target.closest('.mds-main-menu__parent[aria-controls]');
      if (button) {
        const confirmHover = !stacked() && hoverOpened.has(button) && (!event.pointerType || event.pointerType === 'mouse');
        if (button.getAttribute('aria-expanded') === 'true' && !confirmHover) setExpanded(button, false);
        else open(button);
      } else if (!stacked() && event.target.closest('a')) {
        const parent = event.target.closest('.mds-main-menu__item')?.querySelector('button');
        closeOthers();
        parent?.focus();
      }
    }, { signal });

    doc.addEventListener('keydown', event => {
      if (!nav.contains(event.target)) {
        if (event.key === 'Escape' && !stacked()) closeOthers();
        return;
      }
      keyboard = true;
      const button = event.target.closest('.mds-main-menu__item')?.querySelector('button');
      if (!button) return;
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        event.preventDefault();
        setExpanded(button, false);
        button.focus();
      } else if (event.key === 'ArrowDown' && event.target === button) {
        event.preventDefault();
        open(button);
        button.nextElementSibling.querySelector('a')?.focus();
      }
    }, { signal });

    doc.addEventListener('pointerdown', event => {
      keyboard = false;
      if (!stacked() && !nav.contains(event.target)) {
        const parent = buttons.find(button => button.parentElement.contains(doc.activeElement));
        closeOthers();
        parent?.focus();
      }
    }, { signal });

    doc.addEventListener('focusin', event => {
      if (stacked()) return;
      const item = nav.contains(event.target) ? event.target.closest('.mds-main-menu__item') : null;
      closeOthers(item?.querySelector('button'));
    }, { signal });

    for (const item of nav.querySelectorAll('.mds-main-menu__item')) {
      const button = item.querySelector('button');
      item.addEventListener('pointerenter', event => {
        if (stacked() || !hover.matches || event.pointerType !== 'mouse') return;
        if (keyboard && nav.contains(doc.activeElement) && !item.contains(doc.activeElement)) return;
        if (button) open(button, true);
        else closeOthers();
      }, { signal });
      item.addEventListener('pointerleave', () => {
        if (!stacked() && button && !(keyboard && item.contains(doc.activeElement))) setExpanded(button, false);
      }, { signal });
    }

    const cleanup = () => {
      if (signal.aborted) return;
      abort.abort();
      menuCleanups.delete(nav);
      buttons.forEach((button, index) => setExpanded(button, initialStates[index], false));
    };
    menuCleanups.set(nav, cleanup);
    cleanups.push(cleanup);
  }
  return () => cleanups.forEach(cleanup => cleanup());
}
