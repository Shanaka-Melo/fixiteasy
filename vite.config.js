import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        '404': '404.html',
        guides: 'guides/index.html',
        patchDrywall: 'guides/patch-drywall.html',
        tools: 'tools/index.html',
        calculator: 'calculator/index.html',
        blog: 'blog/index.html',
        painting: 'category/painting.html',
        plumbing: 'category/plumbing.html',
        flooring: 'category/flooring.html',
        electrical: 'category/electrical.html',
        storage: 'category/storage.html',
        outdoor: 'category/outdoor.html',
      },
    },
  },
})