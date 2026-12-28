import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/kargo/',
  title: 'Kargo',
  description: 'A Docker based solution to deploy Geospatial Services',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: 'https://kalisio.github.io/kalisioscope/kargo/kargo-icon-64x64.png' }]
  ],
  themeConfig: {
    logo: 'https://kalisio.github.io/kalisioscope/kargo/kargo-icon-64x64.png',
    outline: [2, 3],
    search: { provider: 'local' },
    nav: [
      { text: 'About', link: '/about/introduction' },
      { text: 'Guides', link: '/guides/understanding-kargo' },
      { text: 'Reference', link: '/reference/environment' },
      { text: 'Tips', link: '/tips/using-gdal' }
    ],
    sidebar: {
      '/about/': getAboutSidebar(),
      '/guides/': getGuidesSidebar(),
      '/reference/': getReferenceSidebar(),
      '/tips/': getTipsSidebar()
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/kalisio/kargo' }
    ],
    footer: {
      copyright: 'MIT Licensed | Copyright © 2017-20xx Kalisio'
    }
  },
  vite: {
    ssr: {
      noExternal: ['@kalisio/vitepress-theme']
    }
  }
})

function getAboutSidebar () {
  return [
    { text: 'Introduction', link: '/about/introduction' },
    { text: 'Roadmap', link: '/about/roadmap' },
    { text: 'Contributing', link: '/about/contributing' },
    { text: 'License', link: '/about/license' },
    { text: 'Contact', link: '/about/contact' }
  ]
}

function getGuidesSidebar () {
  return [
    { text: 'Understanding Kargo', link: '/guides/understanding-kargo' },
    { text: 'Getting Started', link: '/guides/getting-started' },
    { text: 'Advanced usage', link: '/guides/advanced-usage' },
    { text: 'Infrastructure management', link: '/guides/infrastructure-management' }
  ]
}

function getReferenceSidebar () {
  return [
    { text: 'Environment', link: '/reference/environment' },
    { text: 'CLI', link: '/reference/cli' },
    { text: 'Helper scripts', link: '/reference/helper-scripts' },
    { text: 'Scripts library', link: '/reference/scripts-library' }
  ]
}

function getTipsSidebar () {
  return [
    { text: 'Using a private registry', link: '/tips/using-private-registry' },
    { text: 'Using GDAL', link: '/tips/using-gdal' },
    { text: 'Using Artillery', link: '/tips/using-artillery' },
    { text: 'Handling long-running process', link: '/tips/handling-long-running-process' },
    { text: 'Using MongoDB Atlas', link: '/tips/using-mongodb-atlas' },
    { text: 'Extracting OpenStreetMap data', link: '/tips/extracting-osm-data' },
    { text: 'Running express-gateway locally', link: '/tips/running-express-gateway' }
  ]
}
