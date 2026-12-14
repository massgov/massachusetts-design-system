import { useEffect } from 'storybook/preview-api';
import '@massds/mds-components/radio-buttons.css';
import { radioButtonsDefaults } from '../../../../packages/components/src/radio-buttons/radio-buttons.data.js';
import { initRadioButtons } from '../../../../packages/components/src/radio-buttons/radio-buttons.js';
import { renderRadioButtons } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let instance = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');
  const suffix = ++instance;
  preview.innerHTML = renderRadioButtons({
    ...args,
    id: `${args.id || 'radio-buttons'}-story-${suffix}`,
    name: `${args.name || 'radio-buttons'}-story-${suffix}`
  });
  useEffect(() => initRadioButtons(preview), [preview]);
  return preview;
}

export default {
  title: 'Components/Radio Buttons',
  render: renderPlayground,
  args: radioButtonsDefaults,
  parameters: { layout: 'padded' },
  argTypes: {
    label: { control: 'text', description: 'Shared Input wrapper label rendered as a fieldset legend.', table: { category: controlCategories.content } },
    helpText: { control: 'text', table: { category: controlCategories.content } },
    detailsLabel: { control: 'text', description: 'Shown when both Details toggle fields have content.', table: { category: controlCategories.content } },
    detailsContent: { control: 'text', description: 'Trusted rich HTML for the existing Details toggle.', table: { category: controlCategories.content } },
    options: {
      control: 'object',
      description: 'Options accept unique value, label, description, disabled, and an optional textInput object (label, name, helpText, placeholder, value, required).',
      table: { category: controlCategories.content }
    },
    selectedValue: { control: 'text', description: 'Value of the initially selected option; leave empty for no selection.', table: { category: controlCategories.content } },
    required: { control: 'boolean', table: { category: controlCategories.html } },
    disabled: { control: 'boolean', description: 'Disable all options in the group.', table: { category: controlCategories.html } },
    error: { control: 'text', description: 'Message displayed below the controls by the shared Input wrapper; marks the radios invalid. Suppressed when the group is disabled.', table: { category: controlCategories.content } },
    id: { control: 'text', table: { category: controlCategories.html } },
    name: { control: 'text', description: 'Submission name shared by all options in the group. Use a unique name for each independent group.', table: { category: controlCategories.html } }
  }
};

export const Playground = {};
