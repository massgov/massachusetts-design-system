import { useEffect } from 'storybook/preview-api';
import '@massds/mds-components/main-menu.css';
import { mainMenuDefaults, mainMenuOptions } from '../../../../packages/components/src/main-menu/main-menu.data.js';
import { initMainMenu } from '../../../../packages/components/src/main-menu/main-menu.js';
import { renderMainMenu } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let instance = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');
  preview.innerHTML = renderMainMenu({ ...args, id: `${args.id || 'main-menu'}-story-${++instance}` });
  useEffect(() => initMainMenu(preview), [preview]);
  return preview;
}

export default {
  title: 'Components/Main Menu',
  render: renderPlayground,
  args: mainMenuDefaults,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    variant: {
      control: 'select',
      options: mainMenuOptions.variant,
      description: 'Responsive is horizontal above 768px and stacked at 768px and below. Stacked stays vertical.',
      table: { category: controlCategories.design }
    },
    items: {
      control: 'object',
      description: 'Items accept text, href, children, current, expanded, and optional stackedText.',
      table: { category: controlCategories.content }
    },
    id: { control: 'text', table: { category: controlCategories.html } },
    ariaLabel: { control: 'text', table: { category: controlCategories.html } }
  }
};

export const Playground = {};
