import { checkboxDefaults } from '../../../../packages/components/src/checkbox/checkbox.data.js';

export const describedCheckboxOptions = checkboxDefaults.options.map(option => ({
  ...option,
  description: 'Optional description text'
}));

export const otherCheckboxOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  {
    value: 'other',
    label: 'Other',
    textInput: {
      label: 'Other way to contact you',
      name: 'other-contact-method',
      required: true
    }
  }
];
