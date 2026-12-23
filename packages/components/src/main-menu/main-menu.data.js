import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { mainMenuSchema } from './main-menu.schema.js';

export { mainMenuSchema } from './main-menu.schema.js';
export const mainMenuDefaults = getSchemaDefaults(mainMenuSchema);
export const mainMenuOptions = getSchemaOptions(mainMenuSchema);
