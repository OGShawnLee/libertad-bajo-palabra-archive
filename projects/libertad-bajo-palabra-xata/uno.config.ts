import { defineConfig, presetWebFonts, presetUno } from 'unocss';

export default defineConfig({
	shortcuts: {
		'input-label': 'text-dark-300 font-medium text-lg font-roboto',
		"input":
			'p-3 bg-neutral-100 outline-none border-2 border-transparent rounded-md placeholder-neutral-400 text-neutral-900 focus:border-black'
	},
	presets: [
		presetUno(),
		presetWebFonts({
			provider: 'google',
			fonts: {
				roboto: ['Roboto', 'Roboto:300,400,500,700,900'],
				lora: 'Lora'
			}
		})
	]
});
