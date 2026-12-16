import { checkboxDefaults } from '../../../../packages/components/src/checkbox/checkbox.data.js';

export const describedCheckboxOptions = checkboxDefaults.options.map(option => ({
  ...option,
  description: 'Optional description text'
}));

export const otherCheckboxOptions = [
  { value: 'housing', label: 'Housing assistance' },
  { value: 'food', label: 'Food assistance' },
  { value: 'transportation', label: 'Transportation assistance' },
  {
    value: 'other',
    label: 'Other type of assistance',
    textInput: {
      label: 'What other assistance do you need?',
      name: 'other-assistance',
      required: true
    }
  }
];
