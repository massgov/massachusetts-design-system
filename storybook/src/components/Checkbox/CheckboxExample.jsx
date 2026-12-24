import { useEffect, useId, useMemo, useRef } from 'react';
import '@massds/mds-components/checkbox.css';
import { checkboxDefaults } from '../../../../packages/components/src/checkbox/checkbox.data.js';
import { initCheckbox } from '../../../../packages/components/src/checkbox/checkbox.js';
import { renderCheckbox } from '../../utils/component-renderers.js';

export function CheckboxExample(args) {
  const ref = useRef(null);
  const id = `checkbox-example-${useId()}`;
  const html = useMemo(() => renderCheckbox({
    ...checkboxDefaults,
    ...args,
    id,
    name: `${args.name || 'checkbox'}-${id}`
  }), [args, id]);
  useEffect(() => initCheckbox(ref.current), [html]);
  return <div ref={ref} className="sb-unstyled mds-docs-example-frame" dangerouslySetInnerHTML={{ __html: html }} />;
}
