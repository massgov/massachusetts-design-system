const initialized = new WeakSet();

/** Native radios handle selection and keyboard input; this only synchronizes related inputs. */
export function initRadioButtons(root = document) {
  const groups = [...root.querySelectorAll('[data-mds-radio-buttons]')];
  if (root.matches?.('[data-mds-radio-buttons]')) groups.unshift(root);
  const cleanups = [];

  for (const group of groups) {
    if (initialized.has(group)) continue;
    initialized.add(group);
    const win = group.ownerDocument.defaultView;
    const abort = new win.AbortController();
    const { signal } = abort;
    const panels = [...group.querySelectorAll('[data-radio-buttons-other]')];
    const radios = [...group.querySelectorAll('input[type="radio"]')];
    let resetTimer;

    function sync() {
      for (const panel of panels) {
        const radio = radios.find(input => input.id === panel.dataset.radioFor);
        panel.hidden = !radio?.checked;
        panel.disabled = !radio?.checked || radio.matches(':disabled');
      }
    }

    group.addEventListener('change', sync, { signal });
    // Form reset restores native defaultChecked values after the reset event finishes.
    group.closest('form')?.addEventListener('reset', () => {
      win.clearTimeout(resetTimer);
      resetTimer = win.setTimeout(sync, 0);
    }, { signal });
    win.addEventListener('pageshow', sync, { signal });
    sync();
    cleanups.push(() => {
      abort.abort();
      win.clearTimeout(resetTimer);
      initialized.delete(group);
    });
  }
  return () => cleanups.forEach(cleanup => cleanup());
}
