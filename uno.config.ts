import { defineConfig } from "unocss/vite";
import { presetUno, presetWebFonts, transformerDirectives, transformerVariantGroup } from "unocss";

export default defineConfig({
	shortcuts: [
		{
			// COMPONENTS
			input: " with-border w-full px-4 placeholder-text-lesser",
			"input--input": "h-12 bg-milleu-light dark:bg-milleu text-summit-light dark:text-summit",
			"input-pin": "button-side size-12 min-w-12 dark:bg-milleu dark:text-summit text-center",
			"input-textarea": "input min-h-12 py-3 bg-transparent leading-8",
			"input-select": "input input--input min-w-60 inline-flex items-center gap-2 bg-transparent",

			dialog: "with-border-no-focus px-4 py-8 bg-ground-light dark:bg-ground border sm:px-8",
			"dialog--fixed":
				"fixed top-0 inset-0 z-50 max-h-100vh overflow-y-auto sm:(inset-initial top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-h-[calc(100vh-5rem)] w-lg)",
			"dialog-overlay": "fixed inset-0 z-50 bg-milleu-light/90 dark:bg-milleu/90",

			"with-border":
				"border border-button-light dark:border-button outline-none focus:(border-summit-light dark:border-summit)",
			"with-border-no-focus": "border border-button-light dark:border-button outline-none",

			"button-main":
				"bg-ground dark:bg-summit outline-none border border-transparent uppercase font-medium text-summit dark:text-ground text-lg tracking-tight focus:(bg-transparent border-ground text-ground dark:bg-transparent dark:border-summit dark:text-summit)",
			"button-side":
				"with-border bg-transparent hover:(text-summit-light dark:text-summit) focus:(text-summit-light dark:text-summit)",

			link: "hover:(text-marque-light dark:text-marque)",
			"site-header-link": "link w-max text-sm",
			"site-header-link-group": "flex items-center gap-4",

			// TYPOGRAPHY
			heading: "text-summit-light dark:text-summit",
			"heading--1": "font-bold text-4xl",
			"heading--2": "font-semibold text-3xl",
			"heading--3": "font-medium text-2xl",
			"heading--4": "font-medium text-lg",
			"heading--1-profile": "font-bold text-2xl sm:text-4xl",
			badge: "w-fit px-2 py-1 tracking-tight font-medium data-[size=xs]:text-xs data-[size=sm]:text-sm",
			"badge-categories": "flex gap-2",
			"badge--column": "bg-column-light/10 dark:bg-column/10 text-column-light dark:text-column",
			"badge--reach": "bg-accent-light/10 dark:bg-accent/10 text-accent-light dark:text-accent",
			"badge--topic": "bg-marque-light/10 dark:bg-marque/10 text-marque-light dark:text-marque",

			// LAYOUT
			wrapper: "max-w-7xl px-4 mx-auto",
			"wrapper-body": "max-w-7xl mx-auto sm:px-4",
			"button-collection": "flex items-center gap-2",
			"form-vertical": "grid gap-8",
			"input-collection": "grid gap-4",
			"input-group": "group grid gap-2",
			"icon-collection": "flex items-center gap-3",
			"icon-group": "flex items-center gap-1",
			"card-collection-gap": "gap-y-12 gap-x-4",
			"card-row-collection":
				"card-collection-gap grid place-items-start sm:grid-cols-2 lg:grid-cols-4",

			// UTILS
			"grid-center": "grid place-content-center",
			"fixed-center": "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2",

			// CONTENT
			"tip-tap-heading": "heading heading--3",
			"tip-tap-paragraph": "font-light leading-8",
			"tip-tap-strong": "font-semibold text-summit-light dark:text-summit",
			"tip-tap-blockquote":
				"py-4 px-8 border-l-4 border-summit-light dark:border-summit bg-button-light/50 dark:bg-button/50 font-satoshi"
		},
		[
			/^button-square-(.*)$/,
			([, c]) => {
				return `size-${c} min-h-${c} min-w-${c} grid place-items-center`;
			}
		]
	],
	transformers: [transformerDirectives({ applyVariable: ["--uno"] }), transformerVariantGroup()],
	theme: {
		colors: {
			accent: "#FB923C",
			"accent-light": "#EA580C",
			marque: "#38BDF8",
			"marque-light": "#0284C7",
			column: "#F87171",
			"column-light": "#DC2626",
			summit: "#FFFFFF",
			"summit-light": "#000000",
			milleu: "#0A0A0A",
			"milleu-light": "#FAFAFA",
			ground: "#000000",
			"ground-light": "#FFFFFF",
			common: "#A3A3A3",
			"common-light": "#525252",
			button: "#171717",
			"button-light": "#E5E5E5",
			lesser: "#737373"
		},
		fontFamily: {
			geist: "Geist, sans-serif"
		}
	},
	presets: [
		presetUno(),
		presetWebFonts({
			provider: "google",
			fonts: {
				satoshi: "Noto Serif"
			}
		})
	]
});
