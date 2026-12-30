import { useId } from 'react';
import '@massds/mds-components/text-area.css';
import { textAreaDefaults } from '../../../../packages/components/src/text-area/text-area.data.js';
import { renderTextArea } from '../../utils/component-renderers.js';

export const TextAreaExample = ({ open = false, width = 448, ...args }) => {
  const id = useId();
  const markup = renderTextArea({ ...textAreaDefaults, ...args, id: `text-area-${id}` });

  return (
    <div
      className="sb-unstyled mds-docs-example-frame"
      style={{ '--mds-text-area-width': `${width}px` }}
      dangerouslySetInnerHTML={{
        __html: open ? markup.replace('<details ', '<details open ') : markup
      }}
    />
  );
};
