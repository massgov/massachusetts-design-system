import { useEffect } from 'storybook/preview-api';
import '@massds/mds-components/button.css';
import '@massds/mds-components/main-menu.css';
import '@massds/mds-components/site-header.css';
import '@massds/mds-components/utility-nav.css';
import { controlCategories } from '../../utils/controlCategories.js';
import { navigationLayoutDefaults, navigationLayoutOptions, renderNavigationLayout } from './navigation-layouts-renderer.js';
import { initNavigationLayout } from './navigation-layouts.js';
import './navigation-layouts.css';

let instance = 0;

function render(args) {
  const preview = document.createElement('div');
  preview.className = 'sb-unstyled';
  const layout = renderNavigationLayout(args, `navigation-layout-main-menu-${++instance}`);
  preview.append(layout);
  useEffect(() => initNavigationLayout(layout), [layout]);
  return preview;
}

export default {
  title: 'Templates/Navigation layouts',
  render,
  args: navigationLayoutDefaults,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    layout: { control: 'select', options: navigationLayoutOptions, table: { category: controlCategories.design } },
    siteName: { control: 'text', table: { category: controlCategories.content } },
    subHeading: { control: 'text', table: { category: controlCategories.content } },
    homeLinkHref: {
      control: 'text',
      description: 'Destination for the Mass.gov link in the utility bar or stacked menu.',
      table: { category: controlCategories.content }
    }
  }
};

export const Playground = {};

export const SiteHeaderWithMainMenu = {
  args: { layout: 'Site header with main menu' },
  tags: ['!dev']
};

export const UtilityNavigationWithSiteHeaderAndMainMenu = {
  args: { layout: 'Utility navigation with site header and main menu' },
  tags: ['!dev']
};

export const UtilityNavigationWithSiteHeader = {
  args: { layout: 'Utility navigation with site header' },
  tags: ['!dev']
};

export const UtilityNavigationWithStackedMainMenuAndSiteHeader = {
  args: { layout: 'Utility navigation with stacked main menu and site header' },
  tags: ['!dev']
};

export const UtilityNavigationWithMassGovLink = {
  args: { layout: 'Utility navigation with a link to Mass.gov, site header, and main menu' },
  tags: ['!dev']
};
