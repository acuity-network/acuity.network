import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Acuity',
  tagline: 'An on-chain CMS designed to replace the Web. Built with Polkadot.',
  favicon: 'img/favicon.ico',

  url: 'https://acuity.network',
  baseUrl: '/',

  onBrokenLinks: 'warn',

  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: undefined,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore',
          authorsMapPath: 'authors.yml',
        },
        pages: {},
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/acuity-logo.svg',
    navbar: {
      title: 'Acuity',
      logo: {
        alt: 'Acuity Logo',
        src: 'img/acuity-logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/acuity-network',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://twitter.com/bluedroplet',
          label: 'X',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Introduction', to: '/docs/getting-started/introduction' },
            { label: 'Why Acuity?', to: '/docs/getting-started/why' },
            { label: 'Features', to: '/docs/getting-started/features' },
            { label: 'Roadmap', to: '/docs/getting-started/roadmap' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/acuity-network' },
            { label: 'X / Twitter', href: 'https://twitter.com/bluedroplet' },
            { label: 'Acuity Index', href: 'https://index.acuity.network/' },
            { label: 'Block Explorer', href: 'https://chains.acuity.network/' },
          ],
        },
        {
          title: 'Legal',
          items: [{ label: 'Privacy Policy', to: '/privacy-policy' }],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Jonathan Brown. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
