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
      label: 'How should we contact you?',
      name: 'other-contact-method',
      helpText: 'Tell us your preferred way to be contacted.',
      required: true
    }
  }
];
