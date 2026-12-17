import { ComponentType, ReactNode } from 'react';
import type { Icons } from '../Icon/Icon';
import { color } from '../_tokens';
import { HeaderLinks } from './data';

export interface HeaderMobileSection {
  name?: string;
  maxItems?: number;
  /** Label of the button that reveals the items beyond `maxItems`. */
  moreLabel?: string;
  /** Eyebrow shown above the revealed items once `moreLabel` is pressed. */
  moreTitle?: string;
  collapsible?: boolean;
  content: {
    title: string;
    href: string;
    linkWrapper?: any;
    icon?: Icons;
    iconColor?: keyof typeof color;
    /** CSS colour for a round tile behind the icon. */
    iconBackground?: string;
    customIcon?: ReactNode;
  }[];
}

export interface HeaderPipelineLink {
  title: string;
  href: string;
  description?: string;
  linkWrapper?: any;
  icon?: Icons;
  iconColor?: keyof typeof color;
  customIcon?: ReactNode;
}

export interface HeaderPipelineStep {
  /** Icon shown in the round step tile above the column. */
  icon: Icons;
  iconColor?: keyof typeof color;
  /** CSS colour of the round step tile. */
  iconBackground?: string;
  /** Main pages, shown with a bold title and a description. */
  links: HeaderPipelineLink[];
  /** Related pages, shown as compact icon rows below the main pages. */
  subpages?: HeaderPipelineLink[];
}

/**
 * A full-width menu that reads left to right as a pipeline: each step is a
 * column with a step tile, main pages and related pages, plus an optional
 * sidebar list (used for integrations).
 */
export interface HeaderDesktopPipeline {
  steps: HeaderPipelineStep[];
  sidebar?: {
    title: string;
    links: HeaderPipelineLink[];
    /**
     * A row below the sidebar list, set off by a rule, for a page that belongs
     * with the platform but isn't an integration (Enterprise).
     */
    footerLink?: HeaderPipelineFooterLink;
  };
}

export interface HeaderPipelineFooterLink extends HeaderPipelineLink {
  /** The `desktopActiveId` this link stands for. */
  id?: string;
  /**
   * Shown only below `fullNavBreakpoint`, for a page that has its own
   * `fullNavOnly` top-level item from there up. From `fullNavBreakpoint` the
   * row is display: none, so it's out of the tab order and the accessibility
   * tree.
   */
  belowFullNavOnly?: boolean;
}

interface HeaderDesktopItemContentBase {
  title: string;
  /**
   * The `desktopActiveId` this entry stands for. When it's the active id, the
   * menu's trigger is marked as containing the current page.
   */
  id?: string;
  /**
   * Shown only below `fullNavBreakpoint`, for pages that have their own
   * `fullNavOnly` top-level item from there up. From `fullNavBreakpoint` the
   * entry is display: none, so it's out of the tab order and the
   * accessibility tree.
   */
  belowFullNavOnly?: boolean;
  description?: string;
  linkWrapper?: any;
  icon?: Icons;
  iconColor?: keyof typeof color;
  customIcon?: ReactNode;
  image?: string;
}

export type HeaderDesktopItemContent =
  | (HeaderDesktopItemContentBase & { type: 'link'; href?: string })
  | (HeaderDesktopItemContentBase & { type: 'separator' })
  | (HeaderDesktopItemContentBase & { type: 'card'; href: string });

export interface HeaderDesktopItem {
  id: string;
  name: string;
  href?: string;
  linkWrapper?: any;
  leftPosition?: number;
  /**
   * Shown only from `fullNavBreakpoint` up. Narrower desktop widths hide the
   * item with display: none, which also takes it out of the tab order and
   * the accessibility tree.
   */
  fullNavOnly?: boolean;
  /**
   * Centres the menu under the header row, like the pipeline menu, with
   * `menu` columns of equal width. Each column is a labelled group named by
   * its first separator. `leftPosition` is ignored.
   */
  wide?: boolean;
  /** Renders the pipeline menu layout instead of `menu` columns. */
  pipeline?: HeaderDesktopPipeline;
  menu?: {
    content: HeaderDesktopItemContent[];
    backgroundColor?: keyof typeof color;
  }[];
}

export interface HeaderProps {
  theme?: 'light' | 'dark';
  logoLinkWrapper?: any;
  desktopActiveId?: string;
  fullWidth?: boolean;
  loggedIn?: boolean;
  maintenanceMode?: boolean;
  isSticky?: boolean;
  links: HeaderLinks;
  TrackSignUp: ComponentType<{ children: ReactNode }>;
}

export type LinkKeys =
  | 'signin'
  | 'signup'
  | 'uiTest'
  | 'visualTest'
  | 'interactionTest'
  | 'accessibilityTest'
  | 'storybook'
  | 'vitest'
  | 'reactNative'
  | 'playwright'
  | 'cypress'
  | 'turboSnap'
  | 'uiReview'
  | 'publish'
  | 'figmaPlugin'
  | 'agents'
  | 'context'
  /** @deprecated Frontend teams is no longer in the navigation. */
  | 'frontendTeams'
  /** @deprecated Design systems is no longer in the navigation; its page redirects to UI Tests. */
  | 'designSystems'
  /** @deprecated Digital agencies is no longer in the navigation; its page redirects to UI Tests. */
  | 'digitalAgencies'
  | 'aboutChromatic'
  | 'careers'
  | 'security'
  | 'enterprise'
  | 'netlify'
  | 'monday'
  | 'collective'
  | 'ezcater'
  | 'blog'
  | 'changelog'
  | 'frontendTestingGuide'
  | 'docs'
  | 'pricing'
  | 'sales'
  | 'steadySnap'
  | 'snapshotCalculator'
  | 'accessibilityBudgetCalculator'
  | 'frontendWorkflowForAI'
  /** @deprecated AI & Agents is no longer in the navigation; /ai redirects to /features/context. */
  | 'ai'
  | 'liveSessions';
