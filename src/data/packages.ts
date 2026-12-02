import type {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {
  faArrowsDownToLine,
  faCode,
  faPalette,
  faScrewdriverWrench,
  faSitemap,
} from '@fortawesome/free-solid-svg-icons';

/**
 * Content for the homepage. Edit this file to add, reorder or reword packages;
 * the hero panel and the package grid both read from it.
 */

/** The BluWizard LABS VPM listing that VRChat Creator Companion (VCC) reads. */
export const VCC_LISTING_URL = 'https://vpm.bluwizard.net/index.json';

/** Opens VCC and asks the user to add the listing. */
export const VCC_ADD_REPO_URL = `vcc://vpm/addRepo?url=${encodeURIComponent(VCC_LISTING_URL)}`;

/** The human-friendly listing page. */
export const VCC_LISTING_PAGE = 'https://vpm.bluwizard.net/';

export const GITHUB_URL = 'https://github.com/BluWizard10';

export type Package = {
  name: string;
  /** Docs route. `onBrokenLinks: 'throw'` fails the build if this doesn't exist. */
  to: string;
  /** Short category label shown next to the name. */
  tag: string;
  description: string;
  icon: IconDefinition;
  /**
   * Tailwind classes for the icon tile's gradient and glow. Always write full class names
   * here (never build them from pieces) so Tailwind can find them when it scans this file.
   */
  accent: string;
};

export const packages: Package[] = [
  {
    name: 'Enhanced Hierarchy System',
    to: '/docs/hierarchy',
    tag: 'Editor',
    description:
      'My personal enhancement to the Unity Hierarchy with quick toggles, custom icons, a component tree, and more.',
    icon: faSitemap,
    accent: 'from-brand-400 to-brand-700 shadow-brand-600/30',
  },
  /*
  {
    name: 'Editor Utilities',
    to: '/docs/editor-utilities',
    tag: 'Editor',
    description:
      'Fixes for odd Unity Editor behaviour plus helper scripts, like the Curve Editor size fix and Find Emission Animations.',
    icon: faScrewdriverWrench,
    accent: 'from-sky-400 to-cyan-600 shadow-cyan-600/30',
  },
  {
    name: 'Poiyomi Presets',
    to: '/docs/poiyomi-presets',
    tag: 'Shaders',
    description: 'A collection of ready-made material presets for the Poiyomi Toon Shader.',
    icon: faPalette,
    accent: 'from-fuchsia-400 to-pink-600 shadow-pink-600/30',
  },
  {
    name: 'Dynamic VRC Floor',
    to: '/docs/dynamic-floor',
    tag: 'Avatars',
    description:
      'A floor collider that holds its position when you jump, so long tails rest naturally. Uses the new VRC Raycast system.',
    icon: faArrowsDownToLine,
    accent: 'from-emerald-400 to-teal-600 shadow-teal-600/30',
  },
  {
    name: 'Udon Templates',
    to: '/docs/udon',
    tag: 'Worlds',
    description:
      'Udon scripts built for BluWizard LABS world projects, ready to reuse in your own.',
    icon: faCode,
    accent: 'from-violet-400 to-indigo-600 shadow-indigo-600/30',
  },
  */
];
