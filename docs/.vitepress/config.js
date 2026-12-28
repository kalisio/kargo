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
      { text: 'Reference', link: '/reference/charts/' },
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
    {
      text: 'Charts',
      link: '/reference/charts/',
      items: [
        getChartGroup('Applications', [
          'crisis', 'kano', 'print', 'weacast'
        ]),
        getChartGroup('Geospatial services', [
          'geokatcher', 'geokoder', 'k2', 'kapture', 'katalog', 'kazarr', 'kfs', 'kross', 'mapcache',
          'mapserver', 'maputnik', 'martin', 'osrm', 'overpass-api', 'thredds', 'tileservergl', 'trakkar',
          'valhalla'
        ]),
        getChartGroup('Platform services', [
          'chirpstack', 'chirpstack-integration', 'express-gateway', 'filebrowser', 'kanboard',
          'knowledge-api', 'knowledge-ingestion', 'mcp', 'oauth2-docs', 'passbolt'
        ]),
        getChartGroup('Databases', [
          'mariadb-operated', 'mongodb-operated', 'postgresql-operated', 'mongo-express', 'redis-commander'
        ]),
        getChartGroup('Krawler jobs', [
          'k-awc-metars', 'k-awc-stations', 'k-awc-tafs', 'k-centipede', 'k-firms',
          'k-hubeau-hydro-observations', 'k-hubeau-hydro-stations', 'k-hubeau-piezo-observations',
          'k-hubeau-piezo-stations', 'k-icos-observations', 'k-icos-stations',
          'k-ineris-geodair-measurements', 'k-ineris-geodair-stations', 'k-ineris-prevair-analyses',
          'k-ineris-prevair-forecasts', 'k-ineris-prevair-measurements', 'k-metar', 'k-meteo-france',
          'k-meteo-france-arome-france-loader', 'k-meteo-france-arpege-europe-loader',
          'k-meteo-france-arpege-world-loader', 'k-meteofrance-paquetobs-observations-1h',
          'k-meteofrance-paquetobs-observations-6m', 'k-meteofrance-paquetobs-stations', 'k-meteoradar',
          'k-openaq-locations', 'k-openaq-measurements', 'k-openradiation', 'k-rte-generation',
          'k-rte-units', 'k-taf', 'k-teleray', 'k-vigicrues', 'k-weatherlink-observations',
          'k-weatherlink-stations'
        ]),
        getChartGroup('Weacast loaders', [
          'weacast-arome-france-high-loader', 'weacast-arome-france-loader', 'weacast-arpege-europe-loader',
          'weacast-arpege-isobaric-europe-loader', 'weacast-arpege-isobaric-world-loader',
          'weacast-arpege-world-loader', 'weacast-gfs-isobaric-world-loader', 'weacast-gfs-world-loader'
        ]),
        getChartGroup('Library', [
          'kargo'
        ])
      ]
    },
    { text: 'Helper scripts', link: '/reference/helper-scripts' },
    { text: 'Scripts library', link: '/reference/scripts-library' }
  ]
}

function getChartGroup (text, charts) {
  return {
    text,
    collapsed: true,
    items: charts.map(chart => ({ text: chart, link: `/reference/charts/${chart}` }))
  }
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
