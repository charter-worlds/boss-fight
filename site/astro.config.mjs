// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://charter-worlds.github.io',
  base: '/boss-fight',
  integrations: [
    starlight({
      title: 'Boss Fight',
      description: 'A turn-based tactics lab for ground and ship encounters',
      disable404Route: true,
      logo: { src: '../docs/mark.svg', alt: 'Boss Fight', href: '/boss-fight/', replacesTitle: false },
      favicon: '/favicon.svg',
      components: {
        Search: './src/components/Search.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/charter-worlds/boss-fight' },
      ],
      sidebar: [
        {
          label: 'Handbook',
          items: [{ autogenerate: { directory: 'handbook' } }],
        },
      ],
      customCss: ['./src/styles/starlight-custom.css'],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
