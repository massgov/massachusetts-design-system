import '@massds/mds-components/switch.css';
import { useArgs } from 'storybook/preview-api';
import { switchDefaults } from '../../../../packages/components/src/switch/switch.data.js';
import { initSwitches } from '../../../../packages/components/src/switch/switch.js';
import { renderSwitch } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

export default {
  title: 'Components/Switch',
  render: (args) => {
    const [, updateArgs] = useArgs();
    const preview = document.createElement('div');
    preview.innerHTML = renderSwitch(args);
    initSwitches(preview);
    preview.addEventListener('change', (event) => {
      updateArgs({ checked: event.target.getAttribute('aria-checked') === 'true' });
    });
    return preview;
  },
  args: switchDefaults,
  argTypes: {
    text: {
      control: 'text',
      table: { category: controlCategories.content }
    },
    checked: {
      control: 'boolean',
      description: 'Sets the switch on or off. Also updates when you interact with the example.',
      table: { category: controlCategories.design }
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label visually. Hidden labels still provide an accessible name.',
      table: { category: controlCategories.design }
    },
    disabled: {
      control: 'boolean',
      table: { category: controlCategories.design }
    }
  }
};

export const Playground = {};
