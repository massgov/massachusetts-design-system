export const radioButtonsSchema = {
  id: { type: 'string', default: 'radio-buttons' },
  name: { type: 'string', default: 'radio-buttons' },
  label: { type: 'string', default: 'Radio button group label' },
  required: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
  helpText: { type: 'string', default: '' },
  detailsLabel: { type: 'string', default: '' },
  detailsContent: { type: 'string', default: '' },
  error: { type: 'string', default: '' },
  selectedValue: { type: 'string', default: '' },
  options: {
    type: 'array',
    default: Array.from({ length: 4 }, (_, index) => ({
      value: `option-${index + 1}`,
      label: 'Radio button label'
    }))
  }
};
