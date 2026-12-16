import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import { expect, userEvent, within } from 'storybook/test';
import { NavDesktopPipeline } from './NavDesktopPipeline';
import { createDesktopMenu } from './data';

const platform = createDesktopMenu().find((item) => item.id === 'platform');

const meta: Meta<typeof NavDesktopPipeline> = {
  title: 'Components/Header/NavDesktopPipeline',
  component: NavDesktopPipeline,
  args: {
    pipeline: platform?.pipeline,
  },
  parameters: {
    layout: 'padded',
    chromatic: { viewports: [1024, 1200] },
  },
  // NavigationMenu.Link needs a NavigationMenu context.
  decorators: [
    (storyFn) => (
      <NavigationMenu.Root>
        <NavigationMenu.List style={{ listStyle: 'none', padding: 0 }}>
          <NavigationMenu.Item>{storyFn()}</NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavDesktopPipeline>;

// Two related pages per column, each column lined up with its step.
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rect = (name: string | RegExp) =>
      canvas.getByRole('link', { name }).getBoundingClientRect();
    const columns: [RegExp, string, string][] = [
      [/UI Context/, 'Visual testing', 'Interaction testing'],
      [/UI Tests/, 'Accessibility testing', 'TurboSnap'],
      [/UI Review/, 'SteadySnap', 'Storybook Publish'],
    ];
    for (const [step, first, second] of columns) {
      await expect(rect(first).left).toBeCloseTo(rect(step).left, 0);
      await expect(rect(second).left).toBeCloseTo(rect(step).left, 0);
      await expect(rect(first).top).toBeCloseTo(rect('Visual testing').top, 0);
      await expect(rect(second).top).toBeGreaterThan(rect(first).top);
    }
  },
};

export const KeyboardFocusMainPage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: /UI Tests/ })).toHaveFocus();
  },
};

// Tab order follows the visual order: the steps from left to right, then the
// related pages down each column, then the integrations.
export const KeyboardFocusSubpage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const order = [
      /UI Context/,
      /UI Tests/,
      /UI Review/,
      'Visual testing',
      'Interaction testing',
      'Accessibility testing',
      'TurboSnap',
      'SteadySnap',
      'Storybook Publish',
      'Storybook',
    ];
    for (const name of order) {
      await userEvent.tab();
      await expect(canvas.getByRole('link', { name })).toHaveFocus();
    }
    // Step back so Chromatic captures the focus ring on a related page.
    await userEvent.tab({ shift: true });
    await expect(
      canvas.getByRole('link', { name: 'Storybook Publish' })
    ).toHaveFocus();
  },
};

export const KeyboardFocusIntegration: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'React Native' });
    link.focus();
    await expect(link).toHaveFocus();
  },
};
