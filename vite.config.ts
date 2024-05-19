import unoCSS from "unocss/vite";
import unoSvelteScoped from "@unocss/svelte-scoped/vite";
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit(), unoCSS(), unoSvelteScoped()]
});
