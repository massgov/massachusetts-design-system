export const dropdownMenuSchema = {
  id: {
    type: 'string',
    default: 'mds-dropdown-menu'
  },
  className: {
    type: 'string',
    default: ''
  },
  ariaLabel: {
    type: 'string',
    default: 'Dropdown Menu'
  },
  ariaLabelledby: {
    type: 'string',
    default: ''
  },
  noIcons: {
    type: 'boolean',
    default: false
  },
  items: {
    type: 'array',
    default: [
      {
        type: 'button',
        buttonType: 'button',
        label: 'Select item',
        iconName: 'smiley',
        iconWeight: 'Regular'
      },
      {
        type: 'button',
        buttonType: 'button',
        label: 'Select item',
        iconName: 'smiley',
        iconWeight: 'Regular'
      },
      {
        type: 'button',
        buttonType: 'button',
        label: 'Select item',
        iconName: 'smiley',
        iconWeight: 'Regular'
      },
      {
        type: 'button',
        buttonType: 'button',
        label: 'Select item',
        iconName: 'smiley',
        iconWeight: 'Regular'
      }
    ]
  }
};
