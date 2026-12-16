import { useEffect } from 'storybook/preview-api';
import '@massds/mds-components/checkbox.css';
import { checkboxDefaults, checkboxOptions } from '../../../../packages/components/src/checkbox/checkbox.data.js';
import { initCheckbox } from '../../../../packages/components/src/checkbox/checkbox.js';
import { renderCheckbox } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let instance = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');
  const suffix = ++instance;
  preview.innerHTML = renderCheckbox({ ...args, id: `${args.id || 'checkbox'}-story-${suffix}`, name: `${args.name || 'checkbox'}-story-${suffix}` });
  useEffect(() => initCheckbox(preview), [preview]);
  return preview;
}

export default {
  title: 'Components/Checkbox',
  render: renderPlayground,
  args: checkboxDefaults,
  parameters: { layout: 'padded' },
  argTypes: {
    configuration: { control: 'select', options: checkboxOptions.configuration, description: 'Single renders the first option; Group renders all options.', table: { category: controlCategories.design } },
    label: { control: 'text', description: 'Shared Input wrapper label rendered as a legend. May be empty for a standalone checkbox.', table: { category: controlCategories.content } },
    options: { control: 'object', description: 'Options accept value, label, description, checked, indeterminate, disabled, and an optional textInput with label, name, and required.', table: { category: controlCategories.content } },
    helpText: { control: 'text', table: { category: controlCategories.content } },
    detailsLabel: { control: 'text', description: 'Text for the shared Input wrapper Details toggle.', table: { category: controlCategories.content } },
    detailsContent: { control: 'text', description: 'Trusted rich HTML for the Details toggle. Both Details fields are needed.', table: { category: controlCategories.content } },
    parentLabel: { control: 'text', description: 'Adds a select-all checkbox in Group mode. It represents enabled children and leaves disabled options unchanged.', table: { category: controlCategories.content } },
    required: { control: 'boolean', description: 'Requires at least one enabled, selected option. Initialize the component for group validation.', table: { category: controlCategories.html } },
    requiredMessage: { control: 'text', description: 'Accessible instruction and native validation message for a required group.', table: { category: controlCategories.content } },
    disabled: { control: 'boolean', table: { category: controlCategories.html } },
    error: { control: 'text', description: 'Message displayed above the checkboxes. Suppressed when the component is disabled.', table: { category: controlCategories.content } },
    id: { control: 'text', table: { category: controlCategories.html } },
    name: { control: 'text', description: 'Submission name shared by the options. Read selected values with FormData.getAll(name).', table: { category: controlCategories.html } }
  }
};

export const Playground = {};
