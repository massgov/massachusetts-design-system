import '@massds/mds-components/content-divider.css';
import {
  contentDividerDefaults,
  contentDividerOptions
} from '../../../../packages/components/src/content-divider/content-divider.data.js';
import { renderContentDivider } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

export default {
  title: 'Components/Content Divider',
  render: (args) => {
    const preview = document.createElement('div');
    preview.className = 'sb-unstyled';
    if (args.orientation === 'Vertical') {
      preview.style.blockSize = '60px';
    }
    preview.innerHTML = renderContentDivider(args);
    return preview;
  },
  args: contentDividerDefaults,
  parameters: {
    layout: 'padded'
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: contentDividerOptions.orientation,
      table: { category: controlCategories.design }
    }
  }
};

export const Playground = {};
