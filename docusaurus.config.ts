import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type * as Preset from '@docusaurus/preset-classic';
import tailwindPostcss from '@tailwindcss/postcss';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'BluWizard LABS',
  tagline: 'Scripts and Utilities for VRChat.',
  favicon: 'img/favicon.ico',
  trailingSlash: false,

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://bluwizard.net',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'BluWizard10', // Usually your GitHub org/user name.
  projectName: 'LabsDocs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownImages: 'warn',
    }
  },

  presets: [
    [
      'classic',
      {
        docs: {
          // Docs live under /docs so the homepage (src/pages/index.tsx) can own "/".
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Tailwind CSS v4 runs as a PostCSS plugin. It's appended (not prepended) so it runs
    // after Docusaurus' own postcss-preset-env pass, which leaves Tailwind's output untouched.
    // The Tailwind entry point and theme live in src/css/custom.css.
    () => ({
      name: 'tailwindcss',
      configurePostCss(postcssOptions) {
        postcssOptions.plugins.push(tailwindPostcss());
        return postcssOptions;
      },
    }),
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      // No text title: the wordmark logo is the title, centered by src/css/site/navbar.css.
      logo: {
        alt: 'BluWizard LABS',
        src: 'img/LabsLogoInv.svg', // dark lettering, for light mode
        srcDark: 'img/LabsLogo.svg', // light lettering, for dark mode
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/blog', label: 'Blog', position: 'left'
        },
        {
          href: 'https://github.com/BluWizard10',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'BluWizard LABS',
        src: 'img/LabsLogoInv.svg',
        srcDark: 'img/LabsLogo.svg',
        href: '/',
      },
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Docs',
              to: '/docs',
            },
            {
              label: 'Enhanced Hierarchy System',
              to: '/docs/hierarchy',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Bluesky',
              href: 'https://bsky.app/bluwizard.net',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/BluWizard10',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BluWizard LABS. Built with Docusaurus using Tailwind CSS.`,
    },
    prism: {
      // Same token colors as before, on the site's mist-900 surface so code blocks match the theme.
      theme: {...prismThemes.vsDark, plain: {...prismThemes.vsDark.plain, backgroundColor: '#161b1d'}},
      darkTheme: {...prismThemes.dracula, plain: {...prismThemes.dracula.plain, backgroundColor: '#161b1d'}},
      // Prism doesn't bundle C# by default; Unity and UdonSharp snippets need it.
      additionalLanguages: ['csharp', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
