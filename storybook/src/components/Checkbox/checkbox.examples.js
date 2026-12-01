import { checkboxDefaults } from '../../../../packages/components/src/checkbox/checkbox.data.js';

export const describedCheckboxOptions = checkboxDefaults.options.map(option => ({
  ...option,
  description: 'Optional description text'
}));
