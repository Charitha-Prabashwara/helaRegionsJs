const fs = require('fs')
const path = require('path')
const { version } = require('../package.json') // safe, no assert

const distDir = path.resolve('./dist')

// Original IIFE + map files
const defaultIifeFile = path.join(distDir, 'index.global.js')
const defaultMapFile = path.join(distDir, 'index.global.js.map')

// New versioned filenames
const newIifeFile = path.join(distDir, `helaRegionsJs.v${version}.js`)
const newMapFile = path.join(distDir, `helaRegionsJs.v${version}.js.map`)

// Rename IIFE
if (fs.existsSync(defaultIifeFile)) {
  fs.renameSync(defaultIifeFile, newIifeFile)
  console.log(`Renamed ${defaultIifeFile} → ${newIifeFile}`)
} else {
  console.error('IIFE file not found. Make sure tsup generated index.global.js')
}

// Rename source map
if (fs.existsSync(defaultMapFile)) {
  fs.renameSync(defaultMapFile, newMapFile)
  console.log(`Renamed ${defaultMapFile} → ${newMapFile}`)
} else {
  console.error('Source map file not found. Make sure tsup generated index.global.js.map')
}
