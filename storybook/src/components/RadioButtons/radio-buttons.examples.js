import { radioButtonsDefaults } from '../../../../packages/components/src/radio-buttons/radio-buttons.data.js';

export const describedRadioOptions = radioButtonsDefaults.options.map(option => ({
  ...option,
  description: 'Optional description text'
}));

export const otherRadioOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  {
    value: 'other',
    label: 'Other',
    textInput: {
      label: 'Tell us your preferred way to be contacted.',
      name: 'other-contact-method',
      required: true
    }
  }
];
