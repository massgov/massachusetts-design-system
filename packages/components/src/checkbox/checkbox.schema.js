export const checkboxSchema = {
  id: { type: 'string', default: 'checkbox' },
  name: { type: 'string', default: 'checkbox' },
  configuration: { type: 'enum', default: 'Group', options: ['Single', 'Group'] },
  label: { type: 'string', default: 'Checkbox group label' },
  helpText: { type: 'string', default: '' },
  required: { type: 'boolean', default: false },
  requiredMessage: { type: 'string', default: 'Select at least one option.' },
  disabled: { type: 'boolean', default: false },
  parentLabel: { type: 'string', default: '' },
  detailsLabel: { type: 'string', default: '' },
  detailsContent: { type: 'string', default: '' },
  error: { type: 'string', default: '' },
  options: {
    type: 'array',
    default: Array.from({ length: 4 }, (_, index) => ({
      value: `option-${index + 1}`,
      label: 'Checkbox label',
      checked: false,
      indeterminate: false,
      disabled: false
    }))
  }
};
