const initializedRoots = new WeakMap();
const switchSelector = 'button[data-mds-switch][role="switch"]';

// Delegate to a container so switches added or re-rendered later also work.
export function initSwitches(root = document) {
  if (initializedRoots.has(root)) {
    return initializedRoots.get(root);
  }

  function handleClick(event) {
    const control = event.target?.closest?.(switchSelector);

    if (!control || control.disabled || event.defaultPrevented || !root.contains(control)) {
      return;
    }

    // The nearest initialized container owns the event when containers overlap.
    if (event.composedPath().find((node) => initializedRoots.has(node)) !== root) {
      return;
    }

    control.setAttribute('aria-checked', String(control.getAttribute('aria-checked') !== 'true'));
    control.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function destroy() {
    root.removeEventListener('click', handleClick);
    if (initializedRoots.get(root) === destroy) {
      initializedRoots.delete(root);
    }
  }

  root.addEventListener('click', handleClick);
  initializedRoots.set(root, destroy);

  return destroy;
}
