import { defineConfig } from "unocss/vite";
import { transformerDirectives, transformerVariantGroup } from "unocss";

export default defineConfig({
  shortcuts: {
    // COMPONENTS
    "with-border": "border border-button-light dark:border-button outline-none focus:(border-summit-light dark:border-summit)",
    "button": "with-border focus:(text-summit-light dark:text-summit)",
    "link": "hover:(text-marque-light dark:text-marque)",
    "site-header-link": "link w-max text-sm",
    "site-header-link-group": "flex items-center gap-4",
    
    // TYPOGRAPHY
    "heading": "text-summit-light dark:text-summit",
    "heading--1": "font-black text-4xl sm:text-5xl",
    "heading--2": "font-bold text-3xl",
    "heading--3": "font-semibold text-2xl",
    "category": "uppercase font-medium",
    "category--reach": "text-accent-light dark:text-accent",
    "category--topic": "text-marque-light dark:text-marque",
    
    // LAYOUT
    "wrapper": "max-w-7xl px-4 mx-auto",
    "wrapper-body": "max-w-7xl mx-auto sm:px-4",
    "icon-collection": "flex items-center gap-3",
    "icon-group": "flex items-center gap-1",

    // UTILS
    "grid-center": "grid place-content-center",
  },
  transformers: [transformerDirectives({ applyVariable: ['--uno'] }), transformerVariantGroup()],
  theme: {
    colors: {
      accent: '#FB923C',
      "accent-light": '#EA580C',
			marque: '#38BDF8',
      "marque-light": '#0284C7',
			column: '#F87171',
      summit: "#FFFFFF",
      "summit-light": "#000000",
      milleu: "#09090B",
      "milleu-light": "#FAFAFA",
      ground: "#000000",
      "ground-light": "#FFFFFF",
      common: "#A1A1AA",
      "common-light": "#52525B",
      button: "#18181B",
      "button-light": "#E4E4E7",
      lesser: "#737373"
    },
    fontFamily: {
      geist: "Geist, sans-serif",
    }
  }
});