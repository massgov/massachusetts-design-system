import { getSchemaDefaults } from '../shared/schema.js';
import { switchSchema } from './switch.schema.js';

export { switchSchema } from './switch.schema.js';

export const switchDefaults = getSchemaDefaults(switchSchema);
