import { babel } from '@rollup/plugin-babel'
import copy from 'rollup-plugin-copy'
import svgSprite from 'rollup-plugin-svg-sprite-deterministic'
import sass from 'rollup-plugin-sass'
import terser from '@rollup/plugin-terser';
import nodeResolve from '@rollup/plugin-node-resolve'
import injectProcessEnv from 'rollup-plugin-inject-process-env'
import commonjs from 'rollup-plugin-commonjs'

export default [
  // Bundle version
  {
    input: 'src/js/bootstrap-italia.entry.js',
    output: {
      file: 'dist/js/bootstrap-italia.bundle.min.js',
      format: 'umd',
      generatedCode: 'es2015',
      name: "bootstrap"
    },
    plugins: [
      babel({
        babelHelpers: 'bundled',
        exclude: 'node_modules/**',
      }),
      copy({
        targets: [
          { src: 'src/assets', dest: 'dist' },
          { src: 'src/fonts', dest: 'dist' },
          // keep a copy in the generated site so browser-sync / jekyll can serve updated assets
          { src: 'dist/**/*', dest: '_site/dist' },
        ],
      }),
      svgSprite({
        outputFolder: 'dist/svg',
      }),
      sass({
        api: 'modern',
        output: 'dist/css/bootstrap-italia.min.css',
        options: {
          style: 'compressed',
          sourceMap: true,
          loadPaths: ['node_modules'],
        },
      }),
      // Ensure dist output is also copied into _site for local preview (after bundle is written)
      copy({
        targets: [
          { src: 'dist/css/bootstrap-italia.min.css', dest: '_site/dist/css' },
        ],
        hook: 'writeBundle'
      }),
      nodeResolve(),
      commonjs(),
      injectProcessEnv({
        NODE_ENV: 'production',
      }),
      terser(),
    ],
  },
  // Non-bundled version
  {
    input: 'src/js/bootstrap-italia.entry.js',
    watch: false,
    output: {
      file: 'dist/js/bootstrap-italia.min.js',
      format: 'umd',
      generatedCode: 'es2015',
      name: "bootstrap",
      globals: {
        '@popperjs/core' : 'Popper',
        '@splidejs/splide' : 'Splide',
        'animejs/lib/anime.es.js' : 'anime',
        'video.js' : 'videojs'
      },
    },
    external: [
      '@popperjs/core',
      '@splidejs/splide',
      'animejs/lib/anime.es.js',
      'video.js'
    ],
    plugins: [
      babel({
        babelHelpers: 'bundled',
        exclude: 'node_modules/**',
      }),
      copy({
        targets: [
          { src: 'src/assets', dest: 'dist' },
          { src: 'src/fonts', dest: 'dist' },
          // ensure site folder gets updated during watch builds
          { src: 'dist/**/*', dest: '_site/dist' },
        ],
      }),
      svgSprite({
        outputFolder: 'dist/svg',
      }),
      sass({
        api: 'modern',
        output: 'dist/css/bootstrap-italia.min.css',
        options: {
          style: 'compressed',
          sourceMap: true,
          loadPaths: ['node_modules'],
        },
      }),
      // Ensure dist output is also copied into _site for local preview (after bundle is written)
      copy({
        targets: [
          { src: 'dist/css/bootstrap-italia.min.css', dest: '_site/dist/css' },
        ],
        hook: 'writeBundle'
      }),
      nodeResolve(),
      commonjs(),
      injectProcessEnv({
        NODE_ENV: 'production',
      }),
      terser(),
    ],
  },
  // Optional player based on Video.js 10: an ES module on its own, not part of the bundle.
  // Video.js 10 has to be loaded as a module; languages are split in chunks, loaded on demand
  {
    input: { 'bootstrap-italia-player.min': 'src/js/bootstrap-italia-player.entry.js' },
    // The language chunks import from the entry: without this, the entry would only be a stub
    preserveEntrySignatures: 'allow-extension',
    output: {
      dir: 'dist/js',
      format: 'es',
      entryFileNames: '[name].js',
      chunkFileNames: 'player/[name].js',
    },
    plugins: [
      sass({
        api: 'modern',
        output: 'dist/css/bootstrap-italia-player.min.css',
        options: {
          style: 'compressed',
          loadPaths: ['node_modules'],
        },
      }),
      nodeResolve(),
      babel({
        babelHelpers: 'bundled',
        exclude: 'node_modules/**',
      }),
      terser(),
      // Same as the bundle: keep a copy in the generated site for local preview
      copy({
        targets: [
          { src: 'dist/js/bootstrap-italia-player.min.js', dest: '_site/dist/js' },
          { src: 'dist/js/player/*', dest: '_site/dist/js/player' },
          { src: 'dist/css/bootstrap-italia-player.min.css', dest: '_site/dist/css' },
        ],
        hook: 'writeBundle',
      }),
    ],
  },
  // ESM version
  {
    // The player has its own input: exporting it from the main file would load Video.js 10 for everyone
    input: ['src/js/bootstrap-italia.esm.js', 'src/js/plugins/player.js'],
    watch: false,
    output: [
      {
        format: 'es',
        exports: 'named',
        sourcemap: true,
        dir: 'dist',
        preserveModules: true
      },
    ],
    plugins: [
      commonjs(),
    ],
  },
  // Entry for documentation
  {
    input: 'docs/assets/src/js/docs-entry.js',
    output: {
      file: 'docs/assets/dist/js/docs.min.js',
      compact: true,
      format: 'iife',
    },
    context: "window",
    plugins: [
      babel({
        babelHelpers: 'bundled',
        exclude: 'node_modules/**',
      }),
      sass({
        api: 'modern',
        output: 'docs/assets/dist/css/docs.min.css',
        options: {
          style: 'compressed',
          loadPaths: ['node_modules'],
        },
      }),
      // copy docs css into _site docs assets for preview
      copy({
        targets: [
          { src: 'docs/assets/dist/css/docs.min.css', dest: '_site/docs/assets/dist/css' },
        ],
        hook: 'writeBundle'
      }),
      injectProcessEnv({
        NODE_ENV: 'production',
      }),
    ],
  }
]
