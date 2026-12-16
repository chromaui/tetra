import { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, screen, within, userEvent, waitFor } from 'storybook/test';
import { color } from '../_tokens';
import { SubNav } from './SubNav';

const meta: Meta<typeof SubNav> = {
  title: 'Components/SubNav',
  component: SubNav,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof SubNav>;

const features = [
  { id: '1', label: 'UI Tests', href: '/ui-tests' },
  { id: '2', label: 'Visual test', href: '/visual-tests', isActive: true },
  { id: '3', label: 'Interaction test', href: '/interaction-tests' },
  { id: '4', label: 'TurboSnap', href: '/turbosnap', external: true },
];

export const Light: Story = {
  args: {
    label: 'Features',
    items: features,
  },
};

export const Dark: Story = {
  args: {
    ...Light.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const Collapsed: Story = {
  ...Dark,
  decorators: [(storyFn) => <div style={{ height: '400px' }}>{storyFn()}</div>],
  globals: {
    backgrounds: { value: 'dark' },
    viewport: { value: 'xs' },
  },
  parameters: {
    chromatic: { viewports: [320] },
    a11y: {
      config: {
        rules: [
          {
            // Radix portal adds aria-hidden to content behind the overlay,
            // making the trigger still focusable. This is a known Radix
            // implementation detail, not an issue in our component.
            id: 'aria-hidden-focus',
            enabled: false,
          },
        ],
      },
    },
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Features',
    });
    MenuButton.focus();
    await userEvent.keyboard('{enter}');
  },
};

/**
 * Page content with its own z-index, such as a hero, sits right below the
 * sub-nav. The open menu has to stay on top of it.
 */
export const CollapsedOverPageContent: Story = {
  ...Collapsed,
  decorators: [
    (storyFn) => (
      <div style={{ height: '400px' }}>
        {storyFn()}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            // An open Radix menu turns pointer events off on the page, which
            // would hide this block from the hit test in the play function.
            pointerEvents: 'auto',
            height: '300px',
            padding: '20px',
            background: color.blue500,
            color: color.white,
          }}
        >
          Page content with a z-index must not cover the open menu.
        </div>
      </div>
    ),
  ],
  play: async (context) => {
    await Collapsed.play?.(context);
    const items = await screen.findAllByRole('menuitem');
    await waitFor(() => {
      for (const item of items) {
        const { left, top, width, height } = item.getBoundingClientRect();
        const topmost = document.elementsFromPoint(
          left + width / 2,
          top + height / 2
        )[0];
        expect(item.contains(topmost)).toBe(true);
      }
    });
  },
};

const integrations = [
  { id: 'storybook', label: 'Storybook', href: '/storybook' },
  { id: 'ai', label: 'AI & Agents', href: '/features/agents' },
  { id: 'vitest', label: 'Vitest', href: '/vitest' },
  {
    id: 'react-native',
    label: 'React Native',
    href: '/react-native',
    isActive: true,
  },
  { id: 'playwright', label: 'Playwright', href: '/playwright' },
  { id: 'cypress', label: 'Cypress', href: '/cypress' },
];

/**
 * Six tabs don't fit on one line just above `sm`, so this list stays a
 * dropdown until `md`.
 */
export const CollapseBelowMd: Story = {
  args: {
    label: 'Features: React Native',
    items: integrations,
    theme: 'dark',
    collapseBelow: 'md',
  },
  globals: {
    backgrounds: { value: 'dark' },
  },
  parameters: {
    chromatic: { viewports: [640, 1024] },
  },
};
