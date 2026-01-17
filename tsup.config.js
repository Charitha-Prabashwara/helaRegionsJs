import { defineConfig } from 'tsup'
import { version } from './package.json'

export default defineConfig({
  entry: ['src/index.js'],
  outFile: `dist/helaRegionsJs.v${version}.js`,
  format: ['cjs', 'esm', 'iife'],
  globalName: 'helaRegionsJs',   // generate both formats
  clean: true,
  dts: false,              // skip TypeScript types (JS project)
  minify: true,
  sourcemap: true,
})
