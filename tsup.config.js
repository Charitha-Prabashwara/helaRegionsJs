import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.js'],
  format: ['cjs', 'esm'],  // generate both formats
  clean: true,
  dts: false,              // skip TypeScript types (JS project)
  minify: true,
  sourcemap: true
})
