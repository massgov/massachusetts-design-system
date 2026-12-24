import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { checkboxSchema } from './checkbox.schema.js';

export { checkboxSchema } from './checkbox.schema.js';
export const checkboxDefaults = getSchemaDefaults(checkboxSchema);
export const checkboxOptions = getSchemaOptions(checkboxSchema);
