---
name: figma-component-generation
description: "Build or extend Massachusetts Design System Twig components from Figma designs, including token-based SCSS, schema-driven data, Storybook integration, and changelog fragments. Use for component implementation in this repo; use figma-storybook-markdown-docs for documentation-only changes."
---

# Figma Component Generation

Turn the supplied Figma design into reusable component source and adoption examples that follow this repository's conventions. Keep the deliverables within the user's requested component and documentation scope.

## Ground the work

- Inspect the working tree and current branch, then read a comparable component and its Storybook pages.
- Read [the component README](../../../packages/components/README.md) for build and distribution conventions and [the code standards](../../../packages/components/docs/CODE_STANDARDS.md) for styling rules.
- Check existing components, assets, tokens, and mixins before introducing new ones. Treat the repo's current source as authoritative when examples in this skill become stale.

## Read the Figma design

1. Load the Figma design-to-code skill before calling `get_design_context`. If it is not installed, read `skill://figma/figma-design-to-code/SKILL.md` through the Figma MCP resource tools.
2. Extract the file key and node ID from the supplied URL. Create or reuse the task's Figma session as required by the tools, and pass its session ID on subsequent eligible calls.
3. Request design context with a screenshot. Pass `skillNames: "resource:figma-design-to-code"` when the guidance came from the MCP resource. Request a screenshot separately if none is returned.
4. Resolve sparse output by requesting the relevant child nodes. Capture the supported variants, states, typography, spacing, assets, and documented interactions before editing.
5. Honor applicable Code Connect mappings. Adapt reference code to Twig and the local styling system; retain screenshots as verification references.

Use supplied overview and guidance frames for documentation content. Request missing design details only when they affect the implementation; do not invent Figma-authored guidance for an unavailable frame.

## Define the component contract

- Translate design properties into content fields and supported options, with defaults consistent with the design and neighboring components.
- Choose semantic HTML, optional content, accessibility attributes, and interaction behavior. A non-interactive label should retain that behavior even when its appearance resembles a control.
- Support `htmlAttributes` where appropriate for the component. Use the shared attribute partial, append custom classes, and exclude attributes owned by the component.
- Keep ordinary strings escaped. Allow rich HTML only for fields whose contract explicitly supports it.

## Author component source

Create `packages/components/src/<component>/` with matching kebab-case filenames:

| File | Responsibility |
| --- | --- |
| `<component>.schema.js` | Accepted fields, defaults, and option lists |
| `<component>.data.js` | Schema-derived defaults, options, and necessary render data |
| `<component>.twig` | Semantic markup, modifiers, conditional content, and includes |
| `<component>.scss` | Self-contained component styles |
| `README.md`, when useful | Component API and implementation notes |

Keep the schema, data, and template responsibilities distinct:

- Use the schema as the source of truth for accepted fields, defaults, and enum options.
- In `.data.js`, re-export the schema and derive `<camelComponentName>Defaults` with `getSchemaDefaults()` from `../shared/schema.js`. Derive options with `getSchemaOptions()` when needed. Export additional option arrays, maps, or computed values only when rendering needs them.
- In Twig, read missing values from the exported defaults, validate enum-like inputs against the exported option arrays, and fall back to the schema defaults. Keep markup decisions, modifier classes, conditional content, and includes in the template.
- The shared build reads the data module as render context. Non-function exports become available to Twig; `default` and names ending in `Schema` are excluded. Schema re-exports remain available to JavaScript consumers.

Use literal static includes, such as `{% include 'icon.twig' with { name: iconName } %}`, so the shared build can discover nested templates and data. Included components' exported defaults and options are exposed automatically; renderer-only data such as the icon SVG map is passed through the rendering setup. Dynamic include targets are not auto-discovered. Custom `.render.js` files and component-local build hooks are reserved for requirements the standard Twig and data path cannot express.

For a compact, working schema/data/Twig example, read [component authoring](references/component-authoring.md) when creating those files or checking the render-context contract.

## Style and integrate

- Use BEM component classes with `mds-` prefixes and direct selectors. Use `--mds-<component>-*` custom properties where they simplify variants.
- Import `@use "pkg:@massds/mds-styles/scss" as mixins;` and reuse typography through `mixins.text(...)` and other applicable mixins.
- Reuse semantic tokens for colors, spacing, radius, and other supported values, without adding token fallbacks. Keep utility classes in documentation layouts and consumer markup rather than referencing them from component SCSS.
- Reuse exact matching local icons and assets. Download required unique design assets following the Figma tool instructions; keep temporary Figma URLs out of the implementation. If the icon inventory changes, run `npm run sync:icon-names --workspace @massds/mds-components`.
- Add the component's `@use` to `packages/components/src/index.scss`.
- Let the shared build generate `dist/<component>/<component>.html`, `.css`, and `.twig`. Standard outputs already have wildcard package exports; no export changes are needed for this path.

## Build Storybook adoption examples

- Add `render<Component>` using `createComponentRenderer()` in `storybook/src/utils/component-renderers.js`. Supply `iconSvgMap` when nested icons need it.
- Create `storybook/src/components/<PascalComponentName>/<component>.stories.js` with the title `Components/<Display Name>` and a `Playground` story. Return a DOM element from the renderer, derive args and options from the component data, and use `controlCategories` for controls.
- Create or update Overview and Guidance pages from the supplied frames. Follow [figma-storybook-markdown-docs](../figma-storybook-markdown-docs/SKILL.md), including its conditional spacing rule for example wrappers. Preserve the shared Markdown page layout when matching Figma content.
- Build `Code.mdx` with `Meta`, `Canvas`, `Controls`, and `StoryCodeTabs`. Generate the HTML tab through the same renderer and expose the compiled component CSS through its public package import. Include relevant JavaScript adoption examples when behavior requires them.
- Reuse real component renderers in documentation examples. Link related components to actual Storybook entries. Implement demonstrated interaction behavior with native HTML where available, and document any behavior the consuming application must provide.

## Record and verify the change

Add or update a fragment under `packages/components/changelog.d/` using the package template. Summarize the component and documentation under the appropriate change type. For this repo workflow, use the current branch name for the filename, replacing `/` with `-`; update an existing fragment for the same work rather than creating duplicates. Keep version bumps, release compilation, commits, and publishing outside component generation unless requested.

For component and Storybook changes, run from the repo root:

```sh
npm run lint:components
npm run build:storybook
git diff --check
```

If local token or style build outputs are missing, build the relevant workspace dependency before retrying. For documentation-only follow-ups, use the Storybook build and diff check; rerun component lint when component source changes.

Verify the default render, supported variants, invalid-option fallbacks, optional content, escaping, attributes, and nested includes as applicable. Check that tokens and assets resolve, controls and code snippets reflect the same configuration, and documentation links target existing entries. Use focused render checks for simple components and behavior tests for meaningful interaction logic; avoid tests that merely mirror markup.

When browser access is available, compare the requested component and docs against the design at a comparable content width. Check narrow layouts, long content, and relevant keyboard, focus, and state behavior. Check spacing between example blocks and adjacent headings or descriptions, as well as gaps inside example rows. Fix in-scope mismatches; report unavailable visual checks explicitly.

Review the final diff for unrelated edits. Report the implemented variants and documentation, validation results, and any remaining limitations. Do not claim visual verification from a successful build alone.
