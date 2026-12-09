import { inputWrapperSchema } from '../input-wrapper/input-wrapper.schema.js';

export const textInputSchema = {
  ...inputWrapperSchema,
  label: { type: 'string', default: 'Text input label' },
  type: { type: 'enum', options: ['text', 'email', 'number', 'password', 'search', 'tel', 'url'], default: 'text' },
  placeholder: { type: 'string', default: '' },
  htmlAttributes: { type: 'object', default: {} }
};
