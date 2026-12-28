import '@massds/mds-components/switch.css';
import { useArgs, useEffect, useMemo } from 'storybook/preview-api';
import { switchDefaults } from '../../../../packages/components/src/switch/switch.data.js';
import { initSwitches } from '../../../../packages/components/src/switch/switch.js';
import { renderSwitch } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

export default {
  title: 'Components/Switch',
  render: (args) => {
    const [, updateArgs] = useArgs();
    const markup = renderSwitch({ ...args, checked: false });
    const preview = useMemo(() => {
      const element = document.createElement('div');
      element.innerHTML = markup;
      return element;
    }, [markup]);
    preview.querySelector('[data-mds-switch]').setAttribute('aria-checked', String(!!args.checked));
    useEffect(() => {
      const destroy = initSwitches(preview);
      const handleChange = (event) => {
        updateArgs({ checked: event.target.getAttribute('aria-checked') === 'true' });
      };
      preview.addEventListener('change', handleChange);
      return () => {
        preview.removeEventListener('change', handleChange);
        destroy();
      };
    }, [preview, updateArgs]);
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
