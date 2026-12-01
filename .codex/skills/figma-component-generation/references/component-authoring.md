# Component authoring example

This reduced Badge example demonstrates the standard schema, data, and Twig contract. Use the actual component design to choose its fields and options.

## Schema: accepted data

`badge.schema.js` owns defaults and supported values:

```js
export const badgeSchema = {
  text: {
    type: 'string',
    default: 'Press release'
  },
  type: {
    type: 'enum',
    default: 'Neutral',
    options: ['Neutral', 'Informative']
  }
};
```

## Data: render context

`badge.data.js` derives values from the schema:

```js
import { getSchemaDefaults, getSchemaOptions } from '../shared/schema.js';
import { badgeSchema } from './badge.schema.js';

export { badgeSchema } from './badge.schema.js';

export const badgeOptions = getSchemaOptions(badgeSchema);
export const badgeDefaults = getSchemaDefaults(badgeSchema);
```

The default build expects `badgeDefaults` for a folder named `badge`; a folder named `status-label` would export `statusLabelDefaults`. Export additional render data only when needed. `badgeSchema` is available to JavaScript consumers and excluded from Twig's render context.

## Twig: rendered markup

`badge.twig` owns fallback decisions, modifier classes, and escaped markup:

```twig
{% set badgeType = type in badgeOptions.type ? type : badgeDefaults.type %}
{% set badgeText = text|default(badgeDefaults.text) %}

<span class="mds-badge mds-badge--type-{{ badgeType|lower|e }}">
  {{- badgeText | e -}}
</span>
```

This example renders the default text when omitted, accepts `Informative`, falls back to `Neutral` for an unsupported type, and escapes text as plain content. The schema helpers derive data; they do not perform runtime validation of incoming values.

## Nested components and the shared build

Use a static include when reusing a component:

```twig
{% if iconName %}
  {% include 'icon.twig' with { name: iconName, decorative: true } %}
{% endif %}
```

The literal template name allows automatic discovery even inside a conditional. The shared renderer registers the included template and exposes its exported defaults and options. Supply renderer-only dependencies through the existing build/Storybook setup, such as `iconSvgMap` for icons. Avoid dynamic include targets because they cannot be discovered automatically.

The normal build reads the component's data module, renders its default HTML, copies Twig source, and compiles SCSS. Add a custom renderer or build hook only for requirements this path cannot represent. Confirm the default render, supported options, fallback behavior, and applicable nested includes before finishing.
