// @ts-nocheck

import { defineConfig, fontProviders } from "astro/config";
import starlight from "@astrojs/starlight";
import netlify from "@astrojs/netlify";
// import starlightHeadingBadges from 'starlight-heading-badges'

// import { createSidebar } from "starlight-sidebar";

import {
  ReferenceTranslations,
} from "@/i18n/sidebar.js";

import { Locales } from "@/i18n/locals";


// import zikojs from "@zikojs/astro";


export default defineConfig({
  vite: {
    optimizeDeps: {
      include: [
        '@zikojs/astro-notebook > debug', 
        '@zikojs/astro-notebook > extend'
      ],
    },
  },
  integrations: [
    // zikojs(),
    starlight({
    title: "ZikoJS",
    components: {
        Tabs: './src/components/Tabs.astro',
      },
    editLink: {
      baseUrl: "https://github.com/zikojs/ziko/edit/main/docs/",
    },
    locales: Locales,
    plugins: [],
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
        label: "Start Here",
        items: [
          {
            autogenerate: {
              directory: "get-started",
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
        label: "Reference",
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