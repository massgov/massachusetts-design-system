export const textAreaSchema = {
  id: { type: 'string', default: 'text-area' },
  name: { type: 'string', default: 'text-area' },
  label: { type: 'string', default: 'Input text area label' },
  value: { type: 'string', default: '' },
  placeholder: { type: 'string', default: '' },
  helpText: { type: 'string', default: '' },
  detailsLabel: { type: 'string', default: '' },
  detailsContent: { type: 'string', default: '' },
  required: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
  error: { type: 'string', default: '' },
  rows: { type: 'number', default: 3 }
};
