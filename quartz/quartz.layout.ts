import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.Masthead({
      logos: [
        {
          src: "uniurb_logo.svg",
          alt: "Università degli Studi di Urbino Carlo Bo",
          href: "https://www.uniurb.it/",
          scale: 0.73,
        },
        {
          src: "mine_logo.svg",
          alt: "MINE, Mapping Italian News",
          href: "https://mine.uniurb.it/",
          scale: 0.64,
        },
      ],
      // The dateline on the homepage, the section name elsewhere.
      label: (slug) =>
        slug.includes("/")
          ? ["MINE Zettelkasten", slug.split("/")[0]]
          : ["Urbino", "43°43′N 12°38′E"],
    }),
  ],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "MINE project": "https://mine.uniurb.it/",
      GitHub: "https://github.com/fabiogiglietto/mine-zettelkasten",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [],
}
