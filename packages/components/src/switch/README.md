# Switch

An immediate on/off setting control. The label appears before a 44 × 24px track and remains unchanged when the state changes. The button provides a minimum 44px-high touch target.

- `text`: plain-text label; defaults to `Switch label`.
- `checked`: initial state; defaults to `false` (Off).
- `showLabel`: shows the label visually; defaults to `true`. When false, the label stays available to assistive technology. Prefer visible labels when possible.
- `disabled`: native disabled state; defaults to `false`.
- `htmlAttributes`: optional native, ARIA, and data attributes on the button. Classes are appended; the component owns `type`, `role`, `aria-checked`, `checked`, `disabled`, and `data-mds-switch`.

## Behavior

Load `switch.js` as a JavaScript module and call `initSwitches()` for the document or a containing element. It returns a cleanup function. Repeating initialization for the same container does not add duplicate listeners; overlapping initialized containers toggle each switch only once.

The native button handles clicks, taps, Space, and Enter. The script changes `aria-checked` and dispatches a bubbling `change` event from the switch. Read `event.target.getAttribute('aria-checked') === 'true'` in an application listener to apply or persist the setting immediately. State changes are not persisted by the component.

`checked` supplies the initial render only. To update a switch programmatically, set its `aria-checked` attribute and update the application setting together. The button has `type="button"`, does not submit a form, and does not contribute a form value. Use switches for settings that apply immediately.

The experimental package exposes the script through `@massds/mds-components/dist/switch/switch.js`. Storybook's Code page provides copyable HTML, CSS, and JavaScript, including initialization.
