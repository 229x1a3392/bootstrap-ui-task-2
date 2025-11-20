// Renders src/templates/*.njk into dist/
import fs from 'fs'
import path from 'path'
import nunjucks from 'nunjucks'

const templatesDir = path.resolve('src/templates')
const assetsDir = path.resolve('src/assets')
const outDir = path.resolve('dist')

nunjucks.configure(templatesDir, { autoescape: false })

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

const tpl = fs.readFileSync(path.join(templatesDir, 'index.njk'), 'utf8')
const rendered = nunjucks.renderString(tpl, {
  title: 'Internship Task Document (Task 1) - Recreated',
  date: new Date().toLocaleDateString()
})
fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8')

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src)
  const stats = exists && fs.statSync(src)
  const isDirectory = exists && stats.isDirectory()
  if (isDirectory) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest)
    fs.readdirSync(src).forEach(function(childItemName) {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName))
    })
  } else if (exists) {
    fs.copyFileSync(src, dest)
  }
}

copyRecursiveSync(assetsDir, path.join(outDir, 'assets'))

console.log('Rendered templates -> dist/index.html')
