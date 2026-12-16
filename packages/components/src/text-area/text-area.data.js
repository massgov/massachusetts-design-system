import { getSchemaDefaults } from '../shared/schema.js';
import { textAreaSchema } from './text-area.schema.js';

export { textAreaSchema } from './text-area.schema.js';
export const textAreaDefaults = getSchemaDefaults(textAreaSchema);
