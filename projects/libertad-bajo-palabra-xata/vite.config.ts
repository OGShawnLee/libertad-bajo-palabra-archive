import UnoCSS from "unocss/vite";
import UnoCSSScoped from "@unocss/svelte-scoped/vite";
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit(), UnoCSS(), UnoCSSScoped()]
});
