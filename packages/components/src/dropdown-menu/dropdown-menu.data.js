import { getSchemaDefaults } from '../shared/schema.js';
import { dropdownMenuSchema } from './dropdown-menu.schema.js';

export { dropdownMenuSchema } from './dropdown-menu.schema.js';

export const dropdownMenuItemTypes = ['button', 'link'];
export const dropdownMenuButtonTypes = ['button', 'submit', 'reset'];
export const dropdownMenuDefaults = getSchemaDefaults(dropdownMenuSchema);
