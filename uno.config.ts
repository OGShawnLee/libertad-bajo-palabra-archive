import { defineConfig } from 'unocss/vite';
import { presetWebFonts, presetUno, transformerDirectives, transformerVariantGroup } from 'unocss';

export default defineConfig({
	shortcuts: {
		'article-collection': 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4',
		wrapper:
			'px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto',
		link: 'hover:text-marque-light hover:dark:text-marque transition duration-150',
		'input-core':
			'w-full px-4 outline-none border border-button-light dark:border-button font-general placeholder-text-middle focus:(border-summit-light dark:border-summit)',
		'select-n-input': 'h-12',
		'select-n-text-area': 'bg-transparent'
	},
	theme: {
		colors: {
			accent: '#FB923C',
			'accent-light': '#EA580C',
			marque: '#38BDF8',
			'marque-light': '#0284C7',
			column: '#F87171',
			'column-light': '#DC2626',
			common: '#E5E5E5',
			'common-light': '#262626',
			lesser: '#A3A3A3',
			'lesser-light': '#525252',
			summit: '#FFFFFF',
			'summit-light': '#000000',
			milleu: '#0A0A0A',
			'milleu-light': '#FAFAFA',
			button: '#171717',
			'button-light': '#E5E5E5',
			ground: '#000000',
			'ground-light': '#FFFFFF',
			middle: '#737373'
		}
	},
	transformers: [transformerDirectives({ applyVariable: ['--uno'] }), transformerVariantGroup()],
	presets: [
		presetUno(),
		presetWebFonts({
			provider: 'fontshare',
			fonts: {
				khand: 'Khand',
				general: 'General Sans'
			}
		})
	]
});
