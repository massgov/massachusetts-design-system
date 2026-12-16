import { useEffect, useId, useMemo, useRef } from 'react';
import '@massds/mds-components/radio-buttons.css';
import { radioButtonsDefaults } from '../../../../packages/components/src/radio-buttons/radio-buttons.data.js';
import { initRadioButtons } from '../../../../packages/components/src/radio-buttons/radio-buttons.js';
import { renderRadioButtons } from '../../utils/component-renderers.js';

export function RadioButtonsExample(args) {
  const ref = useRef(null);
  const id = `radio-buttons-example-${useId()}`;
  const html = useMemo(() => renderRadioButtons({
    ...radioButtonsDefaults,
    ...args,
    id,
    name: `${args.name || 'radio-buttons'}-${id}`
  }), [args, id]);
  useEffect(() => initRadioButtons(ref.current), [html]);
  return <div
    ref={ref}
    className="sb-unstyled mds-docs-example-frame"
    dangerouslySetInnerHTML={{ __html: html }}
  />;
}
