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
  /**
   * Labelled groups of links shown after `content`, each under its own
   * eyebrow. Use with `collapsible` to fold several related lists (such as
   * Resources) into one expandable row.
   */
  groups?: { name: string; content: HeaderMobileSection['content'] }[];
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
  };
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
  /** Renders the pipeline menu layout instead of `menu` columns. */
  pipeline?: HeaderDesktopPipeline;
  /** Position menu columns against the full header row. */
  fullRowPanel?: boolean;
  menu?: {
    content: HeaderDesktopItemContent[];
    label?: string;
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
  /** @deprecated Design Systems is no longer in the navigation. */
  | 'designSystems'
  /** @deprecated Digital Agencies is no longer in the navigation. */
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
