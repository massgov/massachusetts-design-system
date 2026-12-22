import '@massds/mds-components/dropdown-menu.css';
import '../../../../packages/components/src/dropdown-menu/dropdown-menu.js';
import {
  dropdownMenuDefaults
} from '../../../../packages/components/src/dropdown-menu/dropdown-menu.data.js';
import { renderDropdownMenu } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';
import './dropdown-menu.examples.css';

let dropdownMenuStoryInstanceCount = 0;

// Storybook render functions return an HTML element.
function createPreview(html, className = '') {
  const preview = document.createElement('div');

  if (className) {
    preview.className = className;
  }

  preview.innerHTML = html;

  return preview;
}

function createUniqueDropdownMenuArgs(args) {
  dropdownMenuStoryInstanceCount += 1;

  return {
    ...args,
    id: `${args.id || 'mds-dropdown-menu'}-story-${dropdownMenuStoryInstanceCount}`
  };
}

function createInteractiveDropdownMenuMarkup(args) {
  return `
    <button
      type="button"
      class="mds-dropdown-menu-trigger"
      aria-haspopup="true"
      aria-controls="${args.id}"
    >
      Open Menu
    </button>
    ${renderDropdownMenu(args)}
  `;
}

function renderDropdownMenuPreview(args) {
  const renderedArgs = createUniqueDropdownMenuArgs(args);
  const preview = createPreview(
    createInteractiveDropdownMenuMarkup(renderedArgs),
    'mds-dropdown-menu-story-playground'
  );

  queueMicrotask(() => {
    if (!window.dropdownMenu) {
      return;
    }

    window.dropdownMenu.init(preview);
  });

  return preview;
}

function renderDocsDropdownMenuPreview(args) {
  const renderedArgs = createUniqueDropdownMenuArgs(args);

  return createPreview(
    renderDropdownMenu(renderedArgs),
    'mds-dropdown-menu-story-preview'
  );
}

const dropdownMenuExamples = [
  {
    label: 'Default menu example',
    args: {
      ...dropdownMenuDefaults,
      noIcons: true
    }
  },
  {
    label: 'Menu items with icons',
    args: dropdownMenuDefaults
  },
  {
    label: 'Menu with disabled items',
    args: {
      ...dropdownMenuDefaults,
      items: [
        {
          type: 'button',
          buttonType: 'button',
          label: 'Primary action',
          iconName: 'smiley'
        },
        {
          type: 'button',
          buttonType: 'button',
          label: 'Primary disabled action',
          iconName: 'smiley',
          disabled: true
        },
        {
          type: 'button',
          buttonType: 'button',
          label: 'Secondary action',
          iconName: 'smiley'
        },
        {
          type: 'button',
          buttonType: 'button',
          label: 'Secondary disabled action',
          iconName: '',
          disabled: true
        }
      ]
    }
  }
];

function renderDropdownMenuExample(example) {
  const renderedArgs = createUniqueDropdownMenuArgs(example.args);

  return `
    <section class="mds-dropdown-menu-story-examples__item" aria-label="${example.label}">
      <h3 class="mds-dropdown-menu-story-examples__heading">${example.label}</h3>
      <div class="mds-dropdown-menu-story-preview">
        ${renderDropdownMenu(renderedArgs)}
      </div>
    </section>
  `;
}

function renderAllExamples() {
  let examplesHtml = '';

  for (const example of dropdownMenuExamples) {
    examplesHtml += renderDropdownMenuExample(example);
  }

  return createPreview(examplesHtml, 'mds-dropdown-menu-story-examples');
}

const dropdownMenuControls = {
  id: {
    control: 'text',
    table: {
      category: controlCategories.html
    }
  },
  className: {
    control: 'text',
    table: {
      category: controlCategories.html
    }
  },
  ariaLabel: {
    control: 'text',
    table: {
      category: controlCategories.content
    }
  },
  ariaLabelledby: {
    control: 'text',
    description: 'Optional element id used instead of aria-label.',
    table: {
      category: controlCategories.html
    }
  },
  noIcons: {
    control: 'boolean',
    table: {
      category: controlCategories.design
    }
  },
  items: {
    control: 'object',
    description: 'Menu items rendered as links or buttons.',
    table: {
      category: controlCategories.content
    }
  }
};

const meta = {
  title: 'Components/Dropdown Menu',
  render: renderDropdownMenuPreview,
  argTypes: dropdownMenuControls,
  args: {
    ...dropdownMenuDefaults,
    noIcons: true
  },
  parameters: {
    layout: 'padded'
  }
};

export default meta;

export const Playground = {
  args: {
    id: "mds-dropdown-menu-5-story-2"
  }
};

export const DocsPreview = {
  render: renderDocsDropdownMenuPreview,
  tags: ['!dev']
};

export const Examples = {
  render: renderAllExamples,
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  }
};
