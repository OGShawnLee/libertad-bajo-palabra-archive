import { defineConfig } from "unocss/vite";
import { transformerDirectives, transformerVariantGroup } from "unocss";

export default defineConfig({
  shortcuts: {
    "site-header-link": "w-max text-sm hover:text-marque",
    "site-header-link-group": "flex items-center gap-4",

    // TYPOGRAPHY
    "heading": "text-summit-light dark:text-summit",
    "heading--1": "font-black text-4xl sm:text-5xl",
    "heading--2": "font-bold text-3xl",
    "heading--3": "font-semibold text-2xl",
    "category": "uppercase font-medium",
    "category--reach": "text-accent",
    "category--topic": "text-marque",
    
    // LAYOUT
    "wrapper": "max-w-7xl px-4 mx-auto",
    "wrapper-body": "max-w-7xl mx-auto sm:px-4",
    "icon-collection": "flex items-center gap-3",
    "icon-group": "flex items-center gap-1",
  },
  transformers: [transformerDirectives({ applyVariable: ['--uno'] }), transformerVariantGroup()],
  theme: {
    colors: {
      accent: '#FB923C',
			marque: '#38BDF8',
			column: '#F87171',
      summit: "#FFFFFF",
      ground: "#09090B",
      common: "#A1A1AA",
      button: "#18181B",
      lesser: "#737373"
    },
    fontFamily: {
      geist: "Geist, sans-serif",
    }
  }
});