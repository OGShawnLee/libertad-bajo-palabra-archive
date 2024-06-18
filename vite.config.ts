import UnoCSS from "unocss/vite";
import UnoCSSSvelteScoped from "@unocss/svelte-scoped/vite";
import { sveltekit as SvelteKit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		UnoCSS(),
		UnoCSSSvelteScoped(),
		SvelteKit()
	]
});
