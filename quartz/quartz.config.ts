import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "MINE Zettelkasten",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "fabiogiglietto.github.io/mine-zettelkasten",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      // MINE × Uniurb identity: Raleway for titles, Atkinson Hyperlegible for
      // everything else. IBM Plex Mono is for code only.
      typography: {
        header: { name: "Raleway", weights: [700, 800, 900] },
        body: { name: "Atkinson Hyperlegible", weights: [400, 700] },
        code: { name: "IBM Plex Mono", weights: [400, 600] },
      },
      colors: {
        // Gold and light blue are for nodes and lines, never text on a light
        // ground; red is never used for small text. `secondary` and `tertiary`
        // also colour the graph (current page, visited pages).
        lightMode: {
          light: "#f2f2f2", // page background
          lightgray: "#cdd4dc", // borders
          gray: "#5b6472", // muted text, graph nodes
          darkgray: "#1d1d1b", // body text
          dark: "#294973", // headings (navy)
          secondary: "#294973", // links (navy)
          tertiary: "#4d91b3", // visited graph nodes (light blue)
          highlight: "rgba(41, 73, 115, 0.08)",
          textHighlight: "#f9b34266", // ==mark==, gold wash
        },
        // Dark = the navy section divider of the slide template.
        darkMode: {
          light: "#1b3253",
          lightgray: "#49668c",
          gray: "#a4b0bf",
          darkgray: "#dce2ea",
          dark: "#ffffff",
          secondary: "#a9d3e6", // links, a tint of the light blue
          tertiary: "#f9b342", // gold
          highlight: "rgba(169, 211, 230, 0.12)",
          textHighlight: "#f9b34255",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      // parseTags off: the vault carries no frontmatter tags, and inline
      // `#…` in this corpus is a hashtag under study (#StayWoke,
      // #IStandWithPutin), not a tag — Quartz was turning each into a tag
      // link inside the title and minting a /tags/ page for it.
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false, parseTags: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
