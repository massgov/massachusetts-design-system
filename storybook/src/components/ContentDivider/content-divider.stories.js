import '@massds/mds-components/content-divider.css';
import {
  contentDividerDefaults,
  contentDividerOptions
} from '../../../../packages/components/src/content-divider/content-divider.data.js';
import { controlCategories } from '../../utils/controlCategories.js';
import { renderContentDividerExample } from './content-divider.examples.js';

export default {
  title: 'Components/Content Divider',
  render: (args) => {
    const preview = document.createElement('div');
    preview.className = 'sb-unstyled';
    preview.innerHTML = renderContentDividerExample(args);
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
