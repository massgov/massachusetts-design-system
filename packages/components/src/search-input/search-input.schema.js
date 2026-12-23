export const searchInputSchema = {
  id: { type: 'string', default: '' },
  label: { type: 'string', default: 'Search' },
  name: { type: 'string', default: 'q' },
  action: { type: 'string', default: '' },
  placeholder: { type: 'string', default: '' },
  value: { type: 'string', default: '' },
  color: { type: 'enum', options: ['Neutral', 'Primary'], default: 'Neutral' },
  iconOnly: { type: 'boolean', default: false }
};
