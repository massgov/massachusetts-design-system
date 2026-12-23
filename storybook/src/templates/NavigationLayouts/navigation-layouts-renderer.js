import { mainMenuDefaults } from '../../../../packages/components/src/main-menu/main-menu.data.js';
import { siteHeaderDefaults } from '../../../../packages/components/src/site-header/site-header.data.js';
import { utilityNavDefaults } from '../../../../packages/components/src/utility-nav/utility-nav.data.js';
import { renderButton, renderIcon, renderMainMenu, renderSiteHeader, renderUtilityNav } from '../../utils/component-renderers.js';

const layouts = {
  'Site header with main menu': { mainMenu: 'Responsive' },
  'Utility navigation with site header and main menu': { utility: 'none', mainMenu: 'Responsive' },
  'Utility navigation with site header': { utility: 'none' },
  'Utility navigation with stacked main menu and site header': { utility: 'menu', mainMenu: 'Stacked' },
  'Utility navigation with a link to Mass.gov, site header, and main menu': { utility: 'home-link', mainMenu: 'Responsive' }
};

export const navigationLayoutOptions = Object.keys(layouts);

export const navigationLayoutDefaults = {
  layout: navigationLayoutOptions[0],
  siteName: siteHeaderDefaults.siteName,
  subHeading: siteHeaderDefaults.subHeading,
  homeLinkHref: utilityNavDefaults.homeLinkHref
};

const stackedMenuItems = [
  { text: 'Menu label', children: mainMenuDefaults.items[0].children },
  { text: 'Menu item', children: mainMenuDefaults.items[1].children },
  { text: 'Menu item', href: '#' }
];

export function renderNavigationLayout(args, menuId = 'navigation-layout-main-menu') {
  const { layout, siteName, subHeading, homeLinkHref } = { ...navigationLayoutDefaults, ...args };
  const { utility, mainMenu } = layouts[layout];
  const header = document.createElement('header');
  header.className = 'mds-navigation-layout';

  const utilityMarkup = utility ? renderUtilityNav({ navigationType: utility, homeLinkHref }) : '';
  const siteHeaderMarkup = renderSiteHeader({ siteName, subHeading });
  if (mainMenu === 'Stacked') {
    const menuMarkup = renderMainMenu({ id: menuId, variant: mainMenu, items: stackedMenuItems });
    header.innerHTML = `<div class="mds-navigation-layout__menu-anchor">${utilityMarkup}${menuMarkup}</div>${siteHeaderMarkup}`;

    const trigger = header.querySelector('.mds-utility-nav__button--menu');
    trigger.setAttribute('aria-controls', menuId);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-label');
    trigger.querySelector('.mds-button__label').insertAdjacentHTML('beforebegin', `
      <span class="mds-button__icon mds-navigation-layout__close-icon">
        ${renderIcon({ name: 'x', size: 'MD', weight: 'Regular' })}
      </span>
    `);

    const menu = header.querySelector('[data-mds-main-menu]');
    menu.hidden = true;
    menu.insertAdjacentHTML('beforeend', `<div class="mds-navigation-layout__cross-link">${renderButton({
      type: 'Ghost',
      color: 'Primary',
      size: 'LG',
      text: utilityNavDefaults.homeLinkText,
      href: homeLinkHref || utilityNavDefaults.homeLinkHref,
      leftIcon: 'house-line',
      leftIconWeight: 'Regular'
    })}</div>`);
  } else {
    const menuMarkup = mainMenu ? renderMainMenu({ id: menuId, variant: mainMenu }) : '';
    header.innerHTML = utilityMarkup + siteHeaderMarkup + menuMarkup;
  }

  return header;
}
