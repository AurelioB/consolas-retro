import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const defaultBase = repoName && !repoName.endsWith('.github.io') ? `/${repoName}` : '';
const base = process.env.BASE_PATH ?? defaultBase;

const config = {
  preprocess: vitePreprocess(),
  kit: {
    paths: {
      base
    },
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: undefined,
      precompress: false,
      strict: true
    })
  }
};

export default config;
