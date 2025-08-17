import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	kit: {
		paths: {
            base: '/'
        }
	},
    preprocess: vitePreprocess()
};

export default config;
