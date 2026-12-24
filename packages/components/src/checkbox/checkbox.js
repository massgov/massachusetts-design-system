const initialized = new WeakSet();

/** Initialize mixed states, select-all parents, related inputs, and group validation. */
export function initCheckbox(root = document) {
  const groups = [...root.querySelectorAll('[data-mds-checkbox]')];
  if (root.matches?.('[data-mds-checkbox]')) groups.unshift(root);
  const cleanups = [];

  for (const group of groups) {
    if (initialized.has(group)) continue;
    initialized.add(group);
    const win = group.ownerDocument.defaultView;
    const abort = new win.AbortController();
    const { signal } = abort;
    const options = [...group.querySelectorAll('[data-checkbox-option]')];
    const relatedInputs = new Map([...group.querySelectorAll('[data-checkbox-other]')].map(panel => [panel.id, panel]));
    const parent = group.querySelector('[data-checkbox-parent]');
    const required = group.dataset.required === 'true';
    const message = group.dataset.requiredMessage || 'Select at least one option.';
    let validationInput;
    let resetTimer;

    function restoreMixedStates() {
      for (const option of options) option.indeterminate = option.dataset.indeterminate === 'true';
    }

    function sync() {
      const enabled = options.filter(option => !option.matches(':disabled'));
      for (const option of options) {
        const panel = relatedInputs.get(option.getAttribute('aria-controls'));
        if (!panel) continue;
        const selected = option.checked && !option.indeterminate;
        panel.hidden = !selected;
        const disabled = !selected || option.disabled;
        if (panel.disabled !== disabled) panel.disabled = disabled;
      }
      if (parent) {
        const parentDisabled = enabled.length === 0;
        if (parent.disabled !== parentDisabled) parent.disabled = parentDisabled;
        // Disabling the entire group must not erase the parent's displayed state.
        const children = options.filter(option => !option.disabled);
        const selected = children.filter(option => option.checked && !option.indeterminate).length;
        parent.checked = children.length > 0 && selected === children.length;
        parent.indeterminate = children.some(option => option.indeterminate) || (selected > 0 && selected < children.length);
      }
      if (required) {
        if (validationInput) validationInput.setCustomValidity('');
        validationInput = enabled[0];
        if (validationInput && !enabled.some(option => option.checked && !option.indeterminate)) {
          validationInput.setCustomValidity(message);
        }
      }
    }

    function onChange(event) {
      if (event.target === parent && !parent.matches(':disabled')) {
        const checked = parent.checked;
        const changed = options.filter(option => !option.matches(':disabled') && (option.checked !== checked || option.indeterminate));
        for (const option of changed) {
          option.checked = checked;
          option.indeterminate = false;
        }
        sync();
        for (const option of changed) {
          option.dispatchEvent(new win.Event('input', { bubbles: true }));
          option.dispatchEvent(new win.Event('change', { bubbles: true }));
        }
      } else {
        sync();
      }
    }

    group.addEventListener('change', onChange, { signal });
    group.closest('form')?.addEventListener('reset', event => {
      win.clearTimeout(resetTimer);
      resetTimer = win.setTimeout(() => {
        if (event.defaultPrevented) return;
        restoreMixedStates();
        sync();
      }, 0);
    }, { signal });
    win.addEventListener('pageshow', sync, { signal });
    const observer = new win.MutationObserver(sync);
    observer.observe(group, { subtree: true, attributes: true, attributeFilter: ['disabled'] });
    for (let ancestor = group.parentElement; ancestor; ancestor = ancestor.parentElement) {
      if (ancestor.tagName === 'FIELDSET') {
        observer.observe(ancestor, { attributes: true, attributeFilter: ['disabled'] });
      }
    }
    restoreMixedStates();
    sync();
    cleanups.push(() => {
      abort.abort();
      observer.disconnect();
      win.clearTimeout(resetTimer);
      validationInput?.setCustomValidity('');
      initialized.delete(group);
    });
  }
  return () => cleanups.forEach(cleanup => cleanup());
}
