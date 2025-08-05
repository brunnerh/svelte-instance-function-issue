import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	compilerOptions: {
		// hmr: false, // uncomment to fix issue
		compatibility: {
			componentApi: 4,
		},
	},

	kit: {
		adapter: adapter()
	}
};

export default config;
