import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const chartsPath = fileURLToPath(new URL('../../../charts', import.meta.url))

// Publish the README.md file of each chart as a page
export default {
  paths () {
    return fs.readdirSync(chartsPath)
      .filter(chart => fs.existsSync(path.join(chartsPath, chart, 'README.md')))
      .map(chart => {
        const readme = fs.readFileSync(path.join(chartsPath, chart, 'README.md'), 'utf8')
        const content = readme
          // Links between charts target the README.md files
          .replace(/\]\(\.\.\/([\w-]+)\/README\.md/g, '](./$1.md')
          // Prevent Vue from interpolating the Helm templates in inline code
          .replace(/`([^`\n]*\{\{[^`\n]*)`/g, '<code v-pre>$1</code>')
        return { params: { chart }, content }
      })
  }
}
