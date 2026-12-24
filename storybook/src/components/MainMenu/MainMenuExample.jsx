import { useEffect, useId, useMemo, useRef } from 'react';
import '@massds/mds-components/main-menu.css';
import { mainMenuDefaults } from '../../../../packages/components/src/main-menu/main-menu.data.js';
import { initMainMenu } from '../../../../packages/components/src/main-menu/main-menu.js';
import { renderMainMenu } from '../../utils/component-renderers.js';
import './main-menu.examples.css';

export function MainMenuExample({ variant = 'Responsive' }) {
  const ref = useRef(null);
  const id = `main-menu-example-${useId()}`;
  const stacked = variant === 'Stacked';
  const html = useMemo(() => renderMainMenu({
    ...mainMenuDefaults,
    id,
    variant,
    items: Array.from({ length: stacked ? 7 : 5 }, (_, index) => {
      const text = stacked ? 'Menu item' : 'Menu label';
      return !stacked && index === 2
        ? { text, href: '#' }
        : { text, children: Array.from({ length: 3 }, () => ({ text: 'Submenu item', href: '#' })) };
    })
  }), [id, variant, stacked]);
  useEffect(() => initMainMenu(ref.current), [html]);
  return <div
    ref={ref}
    className={`sb-unstyled mds-main-menu-example${stacked ? ' mds-main-menu-example--stacked' : ''}`}
    dangerouslySetInnerHTML={{ __html: html }}
  />;
}
