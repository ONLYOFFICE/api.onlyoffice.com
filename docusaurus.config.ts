import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {docsSections, docspaceSections} from './src/sections';

// SITE_MODE is set in CI (development/testing/production), NODE_ENV works for local dev.
const siteMode =
  process.env.SITE_MODE ?? (process.env.NODE_ENV === 'development' ? 'development' : 'production');
const isProduction = siteMode === 'production';

const siteUrl =
  {
    production: 'https://api.onlyoffice.com',
    testing: 'https://api.teamlab.info',
    development: 'https://api.onlyoffice.io',
  }[siteMode] ?? 'https://api.onlyoffice.com';
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en';

function localize(translations: Record<string, string>): string {
  return translations[locale] ?? translations.en;
}

const announcementIcon = `<svg class="announcement-icon" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.7208 9.36632L9.06551 3.03521L4.38778 8.53469L5.6617 10.7412L12.7208 9.36632ZM4.5377 11.1928L3.4376 9.28738L2.74411 9.68777L3.8442 11.5932L4.5377 11.1928ZM3.26798 7.99944L8.24371 2.15087C8.7364 1.57179 9.6536 1.65536 10.0338 2.31381L13.8292 8.88765C14.2064 9.54151 13.8283 10.3723 13.0874 10.5169L5.56778 11.9828L4.35755 12.6816C3.83143 12.9853 3.15921 12.8052 2.85545 12.2791L1.65526 10.2003C1.35177 9.6742 1.53173 9.00187 2.05774 8.69817L3.26798 7.99944Z" fill="currentColor"/><path d="M8.59781 15.0259C8.11951 15.302 7.50792 15.1382 7.23178 14.6599L6.05563 12.6227C6.02026 12.5615 6.05795 12.4838 6.12798 12.4737L8.57983 12.1205C8.62031 12.1147 8.66025 12.1341 8.6807 12.1695L9.39685 13.4099C9.67299 13.8882 9.50911 14.4998 9.03082 14.7759L8.59781 15.0259Z" fill="currentColor"/></svg>`;

const announcementBarContent = announcementIcon + localize({
  en: `<a target="_blank" href="https://www.onlyoffice.com/blog/category/onlyoffice_10_0?from=api"><b>Meet ONLYOFFICE Docs 10.0</b></a>: modular apps and AI tools, 50+ new features, 1,000 bug fixes, 35 fixed vulnerabilities, and more.`,
  'zh-CN': `<a target="_blank" href="https://www.onlyoffice.com/blog/zh-hans/category/onlyoffice_10_0-zh-hans?from=api"><b>了解 ONLYOFFICE 文档 10.0</b></a>：模块化应用与 AI 工具，50+ 新功能、1000 项错误修复、35 个漏洞修复等。`,
});

// The landing-page cards, flattened for llms-txt: each section carries its group's name.
const llmsTxtSections = [docsSections, docspaceSections].flatMap(({group, items}) =>
  items.map(({sidebar, name, description}) => ({sidebar, group, name, description})),
);

// Marks <html> with `data-us-visitor` when the browser is set to a US time zone, so custom.css
// can show the `footer-us-only` links. It runs in <head>, before the footer is painted. Browsers
// report some zones by their old names (`America/Indianapolis`), so both spellings are listed.
const usVisitorScript = `(function () {
  try {
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (/^(US\\/.+|America\\/(New_York|Detroit|Louisville|Indianapolis|Fort_Wayne|Knox_IN|Kentucky\\/.+|Indiana\\/.+|North_Dakota\\/.+|Chicago|Menominee|Denver|Shiprock|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Atka)|Pacific\\/Honolulu)$/.test(zone)) {
      document.documentElement.setAttribute('data-us-visitor', '');
    }
  } catch (e) {}
})();`;

let keyPath = '';
function sidebarRecursive(item) {
  if (!item.key) {
    item.key = keyPath + item.label;
  }
  
  if (item.type === 'category') {
    const prevPath = keyPath;
    keyPath = (keyPath + item.key) + '.';
    item.items.forEach(sidebarRecursive);
    keyPath = prevPath;
  }
}

const config: Config = {
  // Docusaurus appends this to every page title, so it stays short. The full
  // name goes to the llms-txt plugin below, which is where it earns its keep.
  title: 'ONLYOFFICE',
  tagline:
    'API documentation for ONLYOFFICE Docs and ONLYOFFICE Apps: editor integration and configuration, plugins, macros, and the Office JavaScript API.',
  favicon: 'img/favicon.ico',

  url: siteUrl,
  baseUrl: '/',

  trailingSlash: false,

  noIndex: !isProduction,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
    mermaid: true,
  },

  headTags: [{tagName: 'script', attributes: {}, innerHTML: usVisitorScript}],

  customFields: {
    documentServer: isProduction ? 'https://api.docs.onlyoffice.com/' : 'https://api.docs.teamlab.info/',
    tokenServer: process.env.TOKEN_SERVER_URL ?? `${siteUrl}/sign-token`,
  },

  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true
    },
    faster: {
      mdxCrossCompilerCache: true,
      lightningCssMinimizer: true,
      ssgWorkerThreads: true,

      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      rspackBundler: true,
      rspackPersistentCache: true
    }
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-CN'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          id: 'api',
          sidebarPath: './sidebars.ts',
          path: './site',
          routeBasePath: '',

          editUrl: ({docPath}) => {
            const baseUrl = 'https://github.com/ONLYOFFICE/api.onlyoffice.com/tree/master/site';

            // Transform sample paths: samples/{category}/{subcategory}/... → {category}/{subcategory}/samples/...
            if (docPath.startsWith('samples/')) {
              const parts = docPath.split('/');
              if (parts.length >= 4) {
                const [, category, subcategory, ...rest] = parts;
                let filePath = rest.join('/');

                // Reverse rename: {subcategory}.md → samples.md
                if (filePath === `${subcategory}.md`) {
                  filePath = 'samples.md';
                }

                return `${baseUrl}/${category}/${subcategory}/samples/${filePath}`;
              }
            }

            return `${baseUrl}/${docPath}`;
          },

          async sidebarItemsGenerator({defaultSidebarItemsGenerator, isCategoryIndex, ...args}) {
            const sidebarItems = await defaultSidebarItemsGenerator({
              ...args,
              isCategoryIndex(params) {
                // Exclude index.md
                if (params.fileName.toLowerCase() === 'index') {
                  return false;
                }
                return isCategoryIndex(params);
              },
            });
            keyPath = args.item.dirName;
            sidebarItems.forEach(sidebarRecursive);
            return sidebarItems;
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        blog: {
          path: 'changelog',
          blogTitle: 'Changelog',
          blogDescription: 'The history of updates and changes to the documentation.',
          postsPerPage: 'ALL',
          blogSidebarTitle: 'Changelog',
          blogSidebarCount: 'ALL',
          routeBasePath: 'changelog',
          showReadingTime: false,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    '@docsearch/docusaurus-adapter',
    // Only production loads analytics: testing and development would share the GTM container
    // with it, so the team's own visits to those builds were counted as api.onlyoffice.com traffic.
    isProduction
      ? [
          '@docusaurus/plugin-google-gtag',
          {
            trackingID: 'GTM-5NW47TX'
          },
        ]
      : false,
    [
      './plugins/llms-txt',
      {
        docsPluginId: 'api',
        title: 'ONLYOFFICE API Documentation',
        notes: 'Each section below links to its own llms.txt, a full index of the pages under that section.',
        // Workspace is deprecated and absent from the navbar: no twins, no entries.
        exclude: ['workspace/'],
        sections: llmsTxtSections,
        split: [
          // One llms.txt per editor.
          'docs/office-api/usage-api/',
          // Not the parent: `interacting-with-editors/overview/` stays in the section.
          'docs/plugins/interacting-with-editors/document-api/',
          'docs/plugins/interacting-with-editors/form-api/',
          'docs/plugins/interacting-with-editors/pdf-api/',
          'docs/plugins/interacting-with-editors/presentation-api/',
          'docs/plugins/interacting-with-editors/spreadsheet-api/',
        ],
        optional: [
          {
            name: 'Changelog',
            url: 'changelog',
            description:
              'Release notes for this documentation and the products it covers, newest first.',
          },
          {
            name: 'Playground',
            url: 'playground',
            description:
              'Interactive browser app for running API scripts against a live editor, not readable as text.',
          },
          {
            name: 'Developer forum',
            url: 'https://community.onlyoffice.com/',
            description: 'Community questions, answers, and announcements.',
          },
        ],
      },
    ],
    // Production keeps crawlers off tracking-parameter duplicates and names the sitemap
    // and llms.txt;
    // development is closed to crawlers on top of noIndex. Testing gets no robots.txt until
    // Google drops the api.teamlab.info pages it indexed before noIndex: a `Disallow: /`
    // would stop it re-crawling them and seeing the noindex tag. Then give it `['/']` too.
    siteMode === 'testing'
      ? false
      : [
          './plugins/robots-txt',
          isProduction
            ? {
                disallow: ['/*?_ga=', '/*?from=', '/*?sa=', '/*?spm=', '/*?utm_source='],
                sitemap: true,
                llmsTxt: true,
              }
            : {disallow: ['/']},
        ],
  ],

  themeConfig: {
    image: 'img/favicon.png',
    colorMode: {
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'docs-10-0',
      content: announcementBarContent,
      isCloseable: true,
    },
    navbar: {
      logo: {
        alt: 'ONLYOFFICE',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {
          type: 'dropdown',
          label: 'Docs',
          position: 'left',
          to: 'docs',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'docsDocs',
              label: 'Docs API',
              docsPluginId: 'api',
              className: 'navbar-icon--docs-api',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsOffice',
              label: 'Office API',
              docsPluginId: 'api',
              className: 'navbar-icon--office-api',
            },
            {
              type: 'html',
              value: '<hr class="navbar-dropdown-separator" />',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsPlugins',
              label: 'Plugins',
              docsPluginId: 'api',
              className: 'navbar-icon--plugins',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsMacros',
              label: 'Macros',
              docsPluginId: 'api',
              className: 'navbar-icon--macros',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsAI',
              label: 'AI',
              docsPluginId: 'api',
              className: 'navbar-icon--ai',
            },
            {
              type: 'html',
              value: '<hr class="navbar-dropdown-separator" />',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsBuilder',
              label: 'Document Builder',
              docsPluginId: 'api',
              className: 'navbar-icon--builder',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docsDesktop',
              label: 'Desktop Editors',
              docsPluginId: 'api',
              className: 'navbar-icon--desktop',
            },
          ],
        },
        {
          type: 'dropdown',
          label: 'Apps',
          position: 'left',
          to: 'docspace',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'docspaceApiBackend',
              label: 'API Reference',
              docsPluginId: 'api',
              className: 'navbar-icon--docspace-api',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docspaceJSSdk',
              label: 'Embed SDK',
              docsPluginId: 'api',
              className: 'navbar-icon--embed-sdk',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docspacePlugins',
              label: 'Plugins SDK',
              docsPluginId: 'api',
              className: 'navbar-icon--plugins',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docspaceUiKit',
              label: 'UI Kit',
              docsPluginId: 'api',
              className: 'navbar-icon--ui-kit',
            },
            {
              type: 'docSidebar',
              sidebarId: 'docspaceMCPServer',
              label: 'MCP Server',
              docsPluginId: 'api',
              className: 'navbar-icon--mcp-server',
            },
          ],
        },
        {
          to: 'samples',
          label: 'Samples',
          position: 'left',
        },
        {
          to: 'changelog',
          label: 'Changelog',
          position: 'left'
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/ONLYOFFICE',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get information',
          items: [
            {
              label: 'Integration guides',
              href: 'https://developer.onlyoffice.us/?from=api',
              // Hidden unless `usVisitorScript` marks the visitor as being in the US.
              className: 'footer-us-only',
            },
            {
              label: 'Blog for developers',
              href: 'https://www.onlyoffice.com/blog/category/for-developers?from=api',
            },
            {
              label: 'For contributors',
              href: 'https://www.onlyoffice.com/contribute?from=api',
            },
            {
              label: 'Legal notice',
              href: 'https://www.onlyoffice.com/legalterms?from=api',
            },
          ],
        },
        {
          title: 'Get help',
          items: [
            {
              label: 'Forum',
              href: 'https://community.onlyoffice.com/',
            },
            {
              label: 'Code on GitHub',
              href: 'https://github.com/ONLYOFFICE/',
            },
            {
              label: 'Installation guides',
              href: 'https://helpcenter.onlyoffice.com/installation/docs-developer-index?from=api',
            },
            {
              label: 'Contact support',
              href: 'https://www.onlyoffice.com/support-contact-form?from=api',
            },
            {
              // A static file, not a route: `pathname://` keeps the link checker off it and
              // still prepends the locale's baseUrl, so zh-CN gets /zh-CN/llms.txt.
              label: 'llms.txt',
              to: 'pathname:///llms.txt',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/onlyoffice',
            },
            {
              label: 'X',
              href: 'https://x.com/only_office',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ascensio System SIA. All right reserved`,
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ["bash", "batch", "php", "csharp", "java", "ruby", "json5"],
    },
    // Read by @docsearch/docusaurus-adapter (see `plugins`). Naming the key `algolia` would
    // make preset-classic load @docusaurus/theme-search-algolia beside it.
    docsearch: {
      appId: '59O6KESY1Y',
      apiKey: 'b7dbab0357490826b892aeb2aad32810',

      indices: [{name: 'api-onlyoffice'}],
      contextualSearch: true,

      askAi: {agentId: '32b7bad9-1d08-4403-b762-e98ac3b2874c'},
    },
    languageTabs: [
      {
        highlight: "bash",
        language: "curl",
        logoClass: "curl",
      },
      {
        highlight: "python",
        language: "python",
        logoClass: "python",
      },
      {
        highlight: "javascript",
        language: "javascript",
        logoClass: "javascript",
      },
      {
        highlight: "php",
        language: "php",
        logoClass: "php",
      },
      {
        highlight: "csharp",
        language: "csharp",
        logoClass: "csharp",
      },
      {
        highlight: "java",
        language: "java",
        logoClass: "java",
        variant: "unirest",
      },
    ],
  } satisfies Preset.ThemeConfig,

  themes: ["@docusaurus/theme-mermaid"],
};

export default config;
