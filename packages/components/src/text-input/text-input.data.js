import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { textInputSchema } from './text-input.schema.js';

export { textInputSchema } from './text-input.schema.js';

export const textInputDefaults = getSchemaDefaults(textInputSchema);
export const textInputTypes = getSchemaOptions(textInputSchema).type;
export const textInputAttributeExclusions = [
  ...Object.keys(textInputSchema).map((name) => name.toLowerCase()),
  'class',
  'aria-describedby',
  'aria-invalid',
  'aria-required'
];

export const textInputExampleData = {
  ...textInputDefaults,
  helpText: 'Help text goes here'
};
