import { getSchemaDefaults } from '../shared/schema.js';
import { inputWrapperSchema } from './input-wrapper.schema.js';

export { inputWrapperSchema } from './input-wrapper.schema.js';

export const inputWrapperDefaults = getSchemaDefaults(inputWrapperSchema);

export const inputWrapperExampleData = {
  ...inputWrapperDefaults,
  id: 'example-input',
  helpText: 'Help text goes here',
};
