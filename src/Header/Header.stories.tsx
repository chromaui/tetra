import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { within, userEvent, expect, waitFor } from 'storybook/test';
import { Header } from './Header';
import { defaultLinks } from './data';
import { SubNav } from '../SubNav';
import { desktopBreakpoint, fullNavBreakpoint } from './styles';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

// Chromatic widths on each side of the desktop breakpoint. Below it the desktop
// nav is display: none, so desktop stories (and their play functions) need
// the breakpoint width or wider. Desktop stories cover both nav widths: four
// items from desktopBreakpoint, with Enterprise from fullNavBreakpoint.
const desktopViewports = [desktopBreakpoint, fullNavBreakpoint, 1536];
// Enterprise is hidden below fullNavBreakpoint, so stories about it start there.
const fullNavViewports = [fullNavBreakpoint, 1536];
const mobileViewports = [320, 640, 768, desktopBreakpoint - 1];

// Radix uses PointerEvent for all interactions
// see: https://github.com/radix-ui/primitives/issues/1220

export const DesktopLight: Story = {
  args: {
    theme: 'light',
    links: defaultLinks,
  },
  globals: {
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { viewports: desktopViewports },
  },
};

export const DesktopDark: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    ...DesktopLight.globals,
    backgrounds: { value: 'dark' },
  },
  parameters: {
    ...DesktopLight.parameters,
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const DesktopLightSticky: Story = {
  args: {
    ...DesktopLight.args,
    isSticky: true,
  },
};

export const DesktopDarkSticky: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
    isSticky: true,
  },
  globals: {
    backgrounds: { value: 'dark' },
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const DesktopLoggedOut: Story = {
  args: {
    ...DesktopLight.args,
    loggedIn: false,
  },
};

export const DesktopLoggedIn: Story = {
  args: {
    ...DesktopLight.args,
    loggedIn: true,
  },
};
export const DesktopDarkLoggedIn: Story = {
  args: {
    ...DesktopLight.args,
    loggedIn: true,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const DesktopLoggedOutMaintenance: Story = {
  args: {
    ...DesktopLight.args,
    maintenanceMode: true,
  },
};

export const DesktopLoggedInMaintenance: Story = {
  args: {
    ...DesktopLight.args,
    loggedIn: true,
    maintenanceMode: true,
  },
};

export const WithSubNav: Story = {
  render: (args) => (
    <>
      <Header {...args} />
      <SubNav
        theme="dark"
        label="features"
        items={[
          { id: '1', label: 'UI Tests', href: '/ui-tests' },
          {
            id: '2',
            label: 'Visual test',
            href: '/visual-tests',
            isActive: true,
          },
          { id: '3', label: 'Interaction test', href: '/interaction-tests' },
          { id: '4', label: 'TurboSnap', href: '/turbosnap', external: true },
        ]}
      />
    </>
  ),
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
  },
  parameters: {
    ...DesktopLight.parameters,
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

// Only the active top-level item carries aria-current.
const expectCurrentItem = async (
  canvasElement: HTMLElement,
  name: string,
  value: 'page' | 'true'
) => {
  const nav = within(canvasElement).getByRole('navigation', {
    name: 'Main',
  });
  const current = nav.querySelectorAll('[aria-current]');
  await expect(current).toHaveLength(1);
  await expect(current[0]).toHaveTextContent(name);
  await expect(current[0]).toHaveAttribute('aria-current', value);
};

export const DesktopLightActive: Story = {
  args: {
    ...DesktopLight.args,
    desktopActiveId: 'pricing',
  },
  globals: {
    ...DesktopLight.globals,
  },
  parameters: {
    ...DesktopLight.parameters,
  },
  play: async ({ canvasElement }) => {
    await expectCurrentItem(canvasElement, 'Pricing', 'page');
  },
};

export const DesktopLightPlatformActive: Story = {
  args: {
    ...DesktopLight.args,
    desktopActiveId: 'platform',
  },
  globals: {
    ...DesktopLight.globals,
  },
  parameters: {
    ...DesktopLight.parameters,
  },
  play: async ({ canvasElement }) => {
    await expectCurrentItem(canvasElement, 'Platform', 'true');
  },
};

export const DesktopLightEnterpriseActive: Story = {
  args: {
    ...DesktopLight.args,
    desktopActiveId: 'enterprise',
  },
  globals: {
    ...DesktopLight.globals,
  },
  parameters: {
    chromatic: { viewports: fullNavViewports },
  },
  play: async ({ canvasElement }) => {
    await expectCurrentItem(canvasElement, 'Enterprise', 'page');
  },
};

export const DesktopDarkEnterpriseActive: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
    desktopActiveId: 'enterprise',
  },
  globals: {
    ...DesktopLight.globals,
    backgrounds: { value: 'dark' },
  },
  parameters: {
    chromatic: { viewports: fullNavViewports },
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expectCurrentItem(canvasElement, 'Enterprise', 'page');
  },
};

// On /enterprise below fullNavBreakpoint, the Enterprise page sits in the
// Platform menu, so the Platform trigger is marked as containing it.
export const DesktopEnterpriseActiveMidWidth: Story = {
  args: {
    ...DesktopLight.args,
    desktopActiveId: 'enterprise',
  },
  globals: {
    viewport: { value: 'lg' },
  },
  parameters: {
    chromatic: { viewports: [1100] },
  },
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Main',
    });
    await expect(
      within(nav).queryByRole('link', { name: 'Enterprise' })
    ).not.toBeInTheDocument();
    await waitFor(() =>
      expect(
        within(nav).getByRole('button', { name: 'Platform' })
      ).toHaveAttribute('aria-current', 'true')
    );
  },
};

// Between desktopBreakpoint and fullNavBreakpoint the desktop nav drops
// Enterprise (display: none, so it's out of the accessibility tree too) and
// keeps the other four items at full spacing. 1200 is where the Container's
// side margins double, the tightest width in this range.
export const DesktopEnterpriseHidden: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'lg' },
  },
  parameters: {
    chromatic: { viewports: [1100, 1200] },
  },
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Main',
    });
    await expect(
      within(nav).queryByRole('link', { name: 'Enterprise' })
    ).not.toBeInTheDocument();
    await expect(
      within(nav).getByRole('link', { name: 'Pricing' })
    ).toBeVisible();
  },
};

// From fullNavBreakpoint all five items show, Enterprise included.
export const DesktopFullNav: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { viewports: fullNavViewports },
  },
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Main',
    });
    await expect(
      within(nav).getByRole('link', { name: 'Enterprise' })
    ).toBeVisible();
  },
};

export const DesktopDarkActive: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
    desktopActiveId: 'pricing',
  },
  globals: {
    ...DesktopLight.globals,
    backgrounds: { value: 'dark' },
  },
  parameters: {
    ...DesktopLight.parameters,
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expectCurrentItem(canvasElement, 'Pricing', 'page');
  },
};

export const DesktopLightOpen: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { pauseAnimationAtEnd: true, delay: 600 },
  },
  decorators: [(storyFn) => <div style={{ height: '800px' }}>{storyFn()}</div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Platform',
    });
    MenuButton.focus();
    await userEvent.keyboard('{enter}');
  },
};

const resourceHrefs = {
  'Customer Stories': [
    '/customers/netlify',
    '/customers/monday',
    '/customers/collective',
    '/customers/ezcater',
  ],
  Learn: [
    '/blog/',
    '/live-sessions',
    '/frontend-testing-guide',
    '/frontend-workflow-for-ai',
  ],
  Tools: ['/snapshot-calculator', '/accessibility-budget-calculator'],
};

export const DesktopResourcesOpen: Story = {
  ...DesktopLightOpen,
  args: { ...DesktopLight.args, desktopActiveId: 'resources' },
  parameters: {
    chromatic: {
      ...DesktopLightOpen.parameters?.chromatic,
      viewports: [desktopBreakpoint, 1440],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Resources' });
    await expect(trigger).toHaveAttribute('aria-current', 'true');
    await expect(
      canvas.queryByRole('button', { name: 'Solutions' })
    ).toBeNull();
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    for (const [name, hrefs] of Object.entries(resourceHrefs)) {
      const group = within(await canvas.findByRole('group', { name }));
      await expect(
        group.getAllByRole('link').map((link) => link.getAttribute('href'))
      ).toEqual(hrefs);
    }
  },
};

export const DesktopPlatformOpenMidWidth: Story = {
  ...DesktopLightOpen,
  globals: { viewport: { value: 'lg' } },
  parameters: {
    chromatic: { ...DesktopLightOpen.parameters?.chromatic, viewports: [1100] },
  },
  play: async (context) => {
    await DesktopLightOpen.play?.(context);
    await expect(
      await within(context.canvasElement).findByRole('link', {
        name: 'Enterprise',
      })
    ).toHaveAttribute('href', '/enterprise');
  },
};

export const DesktopDarkOpen: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { pauseAnimationAtEnd: true, delay: 600 },
  },
  decorators: DesktopLightOpen.decorators,
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Platform',
    });
    MenuButton.focus();
    await userEvent.keyboard('{enter}');
  },
};

// Keyboard only: tab to Platform, open it with Enter, move into the menu with
// the arrow key, then close it with Escape and check focus goes back.
export const DesktopDarkKeyboardFocus: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { pauseAnimationAtEnd: true, delay: 600 },
  },
  decorators: DesktopLightOpen.decorators,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole('button', { name: 'Platform' });
    trigger.focus();
    await userEvent.keyboard('{enter}');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{arrowdown}');
    await waitFor(() =>
      expect(canvas.getByRole('link', { name: /UI Context/ })).toHaveFocus()
    );
    await userEvent.keyboard('{escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    // Leave the trigger focused to show the focus ring.
  },
};

export const DesktopLightKeyboardFocusInMenu: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'xl' },
  },
  parameters: {
    chromatic: { pauseAnimationAtEnd: true, delay: 600 },
  },
  decorators: DesktopLightOpen.decorators,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole('button', { name: 'Platform' });
    trigger.focus();
    await userEvent.keyboard('{enter}');
    await userEvent.keyboard('{arrowdown}');
    await userEvent.keyboard('{arrowdown}');
    await waitFor(() =>
      expect(canvas.getByRole('link', { name: /UI Tests/ })).toHaveFocus()
    );
  },
};

// Keyboard only: open Resources and arrow onto its first item, so Chromatic
// captures the focus ring on a dropdown item. The panel is white in both
// themes, so the ring is blue700 here even on the dark header.
const focusFirstResourcesItem: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const trigger = await canvas.findByRole('button', { name: 'Resources' });
  trigger.focus();
  await userEvent.keyboard('{enter}');
  await userEvent.keyboard('{arrowdown}');
  const firstItem = await canvas.findByRole('link', {
    name: /Netlify/,
  });
  await waitFor(() => expect(firstItem).toHaveFocus());
  await expect(firstItem).toHaveStyle({ outlineStyle: 'solid' });
};

export const DesktopLightKeyboardFocusInDropdown: Story = {
  ...DesktopLightKeyboardFocusInMenu,
  play: focusFirstResourcesItem,
};

export const DesktopDarkKeyboardFocusInDropdown: Story = {
  ...DesktopLightKeyboardFocusInMenu,
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
    viewport: { value: 'xl' },
  },
  play: focusFirstResourcesItem,
};

export const TabletLight: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    backgrounds: { value: 'light' },
    viewport: { value: 'md' },
  },
  parameters: {
    chromatic: { viewports: mobileViewports },
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const TabletDark: Story = {
  args: {
    ...DesktopLight.args,
    theme: 'dark',
  },
  globals: {
    backgrounds: { value: 'dark' },
    viewport: { value: 'md' },
  },
  parameters: {
    chromatic: { viewports: mobileViewports },
  },
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },
};

export const TabletOpen: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'md' },
  },
  parameters: {
    chromatic: { viewports: mobileViewports },
  },
  decorators: [(storyFn) => <div style={{ height: '900px' }}>{storyFn()}</div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
  },
};

export const TabletExpandSubMenu: Story = {
  ...TabletOpen,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
    const body = within(document.body);
    const integrations = await body.findByRole('button', {
      name: 'Integrations',
    });
    integrations.focus();
    await userEvent.keyboard('{enter}');
    await expect(integrations).toHaveAttribute('aria-expanded', 'true');
  },
};

export const MobileOpen: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'xs' },
  },
  parameters: {
    chromatic: { viewports: mobileViewports },
  },
  decorators: DesktopLightOpen.decorators,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
    const menu = within(await within(document.body).findByRole('dialog'));
    const firstLinks = menu.getAllByRole('link').slice(0, 4);
    await expect(firstLinks.map((link) => link.textContent)).toEqual([
      'UI Context',
      'UI Tests',
      'UI Review',
      'Enterprise',
    ]);
    await expect(menu.queryByRole('button', { name: 'Use cases' })).toBeNull();
    await expect(menu.getByText('Resources')).toBeVisible();
  },
};

export const MobileResourcesOpen: Story = {
  ...MobileOpen,
  play: async (context) => {
    await MobileOpen.play?.(context);
    const menu = within(await within(document.body).findByRole('dialog'));
    for (const [name, hrefs] of Object.entries(resourceHrefs)) {
      const trigger = menu.getByRole('button', { name });
      trigger.focus();
      await userEvent.keyboard('{Enter}');
      const controlsId = trigger.getAttribute('aria-controls');
      const panel = controlsId && document.getElementById(controlsId);
      if (!panel) throw new Error('Missing Resources group panel');
      await waitFor(() => expect(panel).toBeVisible());
      await expect(
        within(panel)
          .getAllByRole('link')
          .map((link) => link.getAttribute('href'))
      ).toEqual(hrefs);
    }
  },
};

export const MobileOpenTall: Story = {
  ...MobileOpen,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);

    const sections = [
      'View all features',
      'Integrations',
      'Customer Stories',
      'Learn',
      'Tools',
      'Company',
    ];
    for (const section of sections) {
      const buttons = document.querySelectorAll('button');
      for (const btn of buttons) {
        if (btn.textContent?.trim().startsWith(section)) {
          await userEvent.click(btn);
          break;
        }
      }
    }
    // The desktop nav hides Enterprise below fullNavBreakpoint; the mobile
    // menu lists it directly under Platform.
    await expect(
      await within(document.body).findByRole('link', { name: /Enterprise/ })
    ).toBeVisible();
  },
};

export const MobileViewAllFeatures: Story = {
  ...MobileOpen,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
    await expect(MenuButton).toHaveAttribute('aria-expanded', 'true');
    const body = within(document.body);
    await userEvent.click(
      await body.findByRole('button', { name: 'View all features' })
    );
  },
};

export const MobileIntegrationsOpen: Story = {
  ...MobileOpen,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
    const body = within(document.body);
    await userEvent.click(
      await body.findByRole('button', { name: 'Integrations' })
    );
  },
};

export const DesktopFullWidth: Story = {
  args: {
    ...DesktopLight.args,
    fullWidth: true,
  },
};

export const MobileFullWidth: Story = {
  args: {
    ...DesktopLight.args,
  },
  globals: {
    viewport: { value: 'xs' },
  },
  decorators: DesktopLightOpen.decorators,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const MenuButton = await canvas.findByRole('button', {
      name: 'Toggle Menu',
    });
    await userEvent.click(MenuButton);
  },
};
