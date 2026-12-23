import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { searchInputSchema } from './search-input.schema.js';

export { searchInputSchema } from './search-input.schema.js';
export const searchInputDefaults = getSchemaDefaults(searchInputSchema);
export const searchInputOptions = getSchemaOptions(searchInputSchema);
