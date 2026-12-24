import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { contentDividerSchema } from './content-divider.schema.js';

export { contentDividerSchema } from './content-divider.schema.js';

export const contentDividerOptions = getSchemaOptions(contentDividerSchema);
export const contentDividerDefaults = getSchemaDefaults(contentDividerSchema);
