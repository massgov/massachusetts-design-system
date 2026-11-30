const children = () => Array.from({ length: 3 }, () => ({ text: 'Submenu item', href: '#' }));

export const mainNavigationSchema = {
  id: { type: 'string', default: 'main-navigation' },
  ariaLabel: { type: 'string', default: 'Main menu' },
  variant: { type: 'enum', default: 'Responsive', options: ['Responsive', 'Stacked'] },
  items: {
    type: 'array',
    default: [
      { text: 'Menu label', stackedText: 'Menu item', children: children() },
      { text: 'Menu label', stackedText: 'Menu item', children: children() },
      { text: 'Menu label', stackedText: 'Menu item', href: '#' },
      { text: 'Menu label', stackedText: 'Menu item', children: children() },
      { text: 'Menu label', stackedText: 'Menu item', children: children() }
    ]
  }
};
