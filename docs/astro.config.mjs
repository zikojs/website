// @ts-nocheck

import { defineConfig, fontProviders } from "astro/config";
import starlight from "@astrojs/starlight";
import { unified } from '@astrojs/markdown-remark';
import netlify from "@astrojs/netlify";
// import rehypeMindElixir from 'rehype-mind-elixir';
import starlightLlmsTxt from 'starlight-llms-txt'
import starlightPageActions from 'starlight-page-actions'
import starlightUiTweaks from 'starlight-ui-tweaks'

const SITE = 'https://zikojs-docs.netlify.app/'


// import starlightHeadingBadges from 'starlight-heading-badges'

// import { createSidebar } from "starlight-sidebar";

import {
  ReferenceTranslations,
} from "@/i18n/sidebar.js";

import { Locales } from "@/i18n/locals";


// import zikojs from "@zikojs/astro";


export default defineConfig({
  site: SITE,
  vite: {
    optimizeDeps: {
      include: [
        '@zikojs/astro-notebook > debug', 
        '@zikojs/astro-notebook > extend'
      ],
    },
  },
  // markdown: {
  //   processor: unified({
  //     rehypePlugins: [
  //       [rehypeMindElixir, { useCdn: true }],
  //       // rehypeGlimpse,
  //     ],
  //   }),
  // },
  integrations: [
    // zikojs(),
    starlight({
    // markdown : {
    //   rehypePlugins : [rehypeMindElixir]
    // },
    title: "ZikoJS",
    components: {
        Tabs: './src/components/Tabs.astro',
      },
    editLink: {
      baseUrl: "https://github.com/zikojs/ziko/edit/main/docs/",
    },
    locales: Locales,
    plugins: [
      starlightPageActions({
        baseUrl : SITE,
        share : true,
        // actions: {
        //   cursor: true,
        //   githubCopilot: true,
        // },
        position: "table-of-contents",
      }),
      starlightLlmsTxt(),
      // starlightUiTweaks({
      //   ad: {
      //       image: "/ad-image.png",
      //       title: "Try Our New Product",
      //       description: "Boost your productivity with our latest tool.",
      //       buttonLabel: "Learn More",
      //       buttonHref: "https://example.com/product",
      //     },
      // }),
      // starlightUiTweaks({
      //     footer: {
      //       showSocialIcons: true,
      //       copyright: "zikojs",
      //       firstColumn: {
      //         title: "Product",
      //         links: [
      //           { label: "Features", href: "/features" },
      //           { label: "Pricing", href: "/pricing" },
      //           { label: "Changelog", href: "/changelog" },
      //         ],
      //       },
      //       secondColumn: {
      //         title: "Resources",
      //         links: [
      //           { label: "Documentation", href: "/docs" },
      //           { label: "Guides", href: "/guides" },
      //           { label: "API Reference", href: "/api" },
      //         ],
      //       },
      //       thirdColumn: {
      //         title: "Support",
      //         links: [
      //           { label: "Help Center", href: "/help" },
      //           { label: "Community", href: "/community" },
      //           { label: "Contact", href: "/contact" },
      //         ],
      //       },
      //       fourthColumn: {
      //         title: "Company",
      //         links: [
      //           { label: "About", href: "/about" },
      //           { label: "Blog", href: "/blog" },
      //           { label: "Careers", href: "/careers" },
      //         ],
      //       },
      //     },
      //   }),
    ],
    customCss: [
      "./src/styles/custom.css",
      "./src/styles/theme.css"
    ],
    social: [
      {
        icon: "github",
        label: "GitHub",
        href: "https://github.com/zikojs/ziko",
      },
    ],
    sidebar: [
      {
        label: "Guides",
        items: [
          {
            autogenerate: {
              directory: "guides",
            },
          },
        ],
      },
       {
        label: "Concepts",
        items: [
          {
            autogenerate: {
              directory: "concepts",
            },
          },
        ],
      },
      {
        label: "API",
        items: [
          {
            autogenerate: {
              directory: "reference",
            },
          },
        ],
      },
      // createSidebar(ReferenceTranslations),
    ],
  }),
  // starlightHeadingBadges()
],
// fonts: [
//     {
//       name: "Bricolage Grotesque",
//       cssVariable: "--font-bricolage",
//       provider: fontProviders.google(),
//       weights: ["600 800"],
//       styles: ["normal"],
//       subsets: ["latin"],
//       fallbacks: ["system-ui", "sans-serif"],
//       options: {
//         experimental: {
//           variableAxis: { opsz: ["96"], wdth: [["75", "100"]] },
//         },
//       },
//     },
//     {
//       name: "Hanken Grotesk",
//       cssVariable: "--font-hanken",
//       provider: fontProviders.google(),
//       weights: ["400 700"],
//       styles: ["normal"],
//       subsets: ["latin"],
//       fallbacks: ["system-ui", "sans-serif"],
//     },
//     {
//       name: "JetBrains Mono",
//       cssVariable: "--font-jetbrains",
//       provider: fontProviders.google(),
//       weights: ["400 700"],
//       styles: ["normal"],
//       subsets: ["latin"],
//       fallbacks: ["ui-monospace", "monospace"],
//     },
//   ],

  // adapter: netlify(),
});