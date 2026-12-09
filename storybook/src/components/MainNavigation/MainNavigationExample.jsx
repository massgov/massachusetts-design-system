import { useEffect, useId, useMemo, useRef } from 'react';
import '@massds/mds-components/main-navigation.css';
import { mainNavigationDefaults } from '../../../../packages/components/src/main-navigation/main-navigation.data.js';
import { initMainNavigation } from '../../../../packages/components/src/main-navigation/main-navigation.js';
import { renderMainNavigation } from '../../utils/component-renderers.js';
import './main-navigation.examples.css';

export function MainNavigationExample({ variant = 'Responsive' }) {
  const ref = useRef(null);
  const id = `main-navigation-example-${useId()}`;
  const stacked = variant === 'Stacked';
  const html = useMemo(() => renderMainNavigation({
    ...mainNavigationDefaults,
    id,
    variant,
    items: Array.from({ length: stacked ? 7 : 5 }, (_, index) => {
      const text = stacked ? 'Menu item' : 'Menu label';
      return !stacked && index === 2
        ? { text, href: '#' }
        : { text, children: Array.from({ length: 3 }, () => ({ text: 'Submenu item', href: '#' })) };
    })
  }), [id, variant, stacked]);
  useEffect(() => initMainNavigation(ref.current), [html]);
  return <div
    ref={ref}
    className={`sb-unstyled mds-main-navigation-example${stacked ? ' mds-main-navigation-example--stacked' : ''}`}
    dangerouslySetInnerHTML={{ __html: html }}
  />;
}
