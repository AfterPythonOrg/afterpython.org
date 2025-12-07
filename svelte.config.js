import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: [vitePreprocess()],
	kit: { 
		adapter: adapter(),
		alias: {
			// '@': 'src/',
			'$components': 'src/lib/components/',
			'$static': 'static/',
		},
	 },
};

export default config;
