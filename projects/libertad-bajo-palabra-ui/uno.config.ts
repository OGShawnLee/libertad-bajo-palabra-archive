import { defineConfig } from 'unocss/vite';
import { presetWebFonts, presetUno, transformerDirectives, transformerVariantGroup } from 'unocss';

// FORMAT STRING
function f(str: string, ...args: any[]) {
	return str.replace(/{(\d+)}/g, (match, number) => {
		return typeof args[number] !== 'undefined' ? args[number] : match;
	});
}

export default defineConfig({
	safelist: [
		'button-square-10',
		'button-square-12',
		'tip-tap-bold',
		'tip-tap-heading',
		'tip-tap-paragraph',
		'tip-tap-blockquote'
	],
	shortcuts: [
		{
			'article-collection': 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4',
			wrapper: 'sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto',
			'wrapper-wide': 'px-4 max-w-7xl mx-auto',
			button:
				'bg-transparent outline-none border border-button-light dark:border-button focus:(border-summit-light dark:border-summit)',
			'button--main': 'bg-summit-light dark:bg-summit text-ground-light dark:text-ground',
			'button--main-rectangle':
				'px-8 flex items-center justify-center uppercase font-medium text-lg text-ground-light dark:text-ground tracking-widest',

			category: 'uppercase tracking-tight',
			'category--link': 'underline underline-offset-2',
			heading: 'font-general text-summit-light dark:text-summit tracking-tight',
			'heading--card': 'font-medium',
			'heading-3': 'heading heading--card text-xl',

			'fixed-center': 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
			'form-vertical': 'grid gap-8',
			link: 'hover:text-marque-light hover:dark:text-marque transition duration-150',
			'input-core':
				'w-full px-4 outline-none border border-button-light dark:border-button placeholder-text-middle focus:(border-summit-light dark:border-summit)',
			'select-n-input': 'h-12',
			'select-n-text-area': 'bg-transparent',

			'text-as-lesser': 'text-sm text-lesser-light dark:text-lesser',

			'flex-x-2': 'flex items-center gap-x-2',
			'flex-x-4': 'flex items-center gap-x-4',

			'tip-tap-bold': 'font-medium text-summit-light dark:text-summit',
			'tip-tap-heading': 'heading text-3xl',
			'tip-tap-paragraph': 'leading-8',
			'tip-tap-blockquote': 'p-4 px-8 border-l-4 border-common-light dark:border-common bg-button-light/25 dark:bg-button border-common-light dark:border-common font-recia leading-8'
		},
		[
			/^button-square-(.*)$/,
			(match) => {
				return f('min-h-{0} min-w-{0} w-{0} grid place-content-center', match[1]);
			}
		]
	],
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
			middle: '#737373',
			disabled: '#262626',
			'disabled-light': '#E5E5E5'
		}
	},
	transformers: [transformerDirectives({ applyVariable: ['--uno'] }), transformerVariantGroup()],
	presets: [
		presetUno(),
		presetWebFonts({
			provider: 'fontshare',
			fonts: {
				switzer: 'Switzer',
				recia: "Recia"
			}
		})
	]
});
