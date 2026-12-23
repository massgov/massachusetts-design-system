import '@massds/mds-components/search-input.css';
import { searchInputDefaults, searchInputOptions } from '../../../../packages/components/src/search-input/search-input.data.js';
import { renderSearchInput } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

function render(args) {
  const preview = document.createElement('div');
  preview.className = 'sb-unstyled mds-docs-example-frame';
  preview.innerHTML = renderSearchInput(args);
  preview.addEventListener('submit', event => event.preventDefault());
  return preview;
}

export default {
  title: 'Components/Search input',
  render,
  args: searchInputDefaults,
  parameters: { layout: 'padded' },
  argTypes: {
    color: { control: 'select', options: searchInputOptions.color, table: { category: controlCategories.design } },
    iconOnly: { control: 'boolean', table: { category: controlCategories.design } },
    label: { control: 'text', description: 'Accessible label for the field and search landmark.', table: { category: controlCategories.content } },
    placeholder: { control: 'text', table: { category: controlCategories.content } },
    value: { control: 'text', description: 'Initial search query.', table: { category: controlCategories.content } },
    action: { control: 'text', description: 'Search results URL. An empty action submits to the current page.', table: { category: controlCategories.html } },
    name: { control: 'text', description: 'Query parameter expected by the search endpoint.', table: { category: controlCategories.html } },
    id: { control: 'text', description: 'Unique field ID. Leave empty to generate one.', table: { category: controlCategories.html } }
  }
};

export const Playground = {};

export const Neutral = { tags: ['!dev'] };
export const Primary = { args: { color: 'Primary' }, tags: ['!dev'] };
export const WithPlaceholder = { args: { label: 'Search Mass.gov', placeholder: 'Search Mass.gov' }, tags: ['!dev'] };
export const IconOnly = { args: { iconOnly: true }, tags: ['!dev'] };
