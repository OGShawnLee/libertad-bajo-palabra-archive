import PresetWebFont from "unocss/preset-web-fonts"
import PresetUno from "unocss/preset-uno"
import { defineConfig } from 'unocss/vite'
import { transformerDirectives ,transformerVariantGroup } from "unocss";

// format string
function f(str: string, ...args: any[]) {
  return str.replace(/{(\d+)}/g, (match, number) => {
    return typeof args[number] !== 'undefined'
      ? args[number]
      : match
  })
}

export default defineConfig({
  shortcuts: [
    // // STATIC
    {
      "article-collection": "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
      "button-main": "h-12 px-8 bg-bot dark:bg-bot-light outline-none border-2 border-transparent rounded-lg font-medium text-bot-light dark:text-bot hover:opacity-75 focus:(bg-transparent border-bot text-accent-light) dark:focus:(bg-transparent border-bot-light text-accent)",
      "fixed-header": "fixed inset-x-0 top-0 z-10 bg-bot-light dark:bg-bot",
      "link": "hover:(text-main-light dark:text-main)",
      "link-darker": "hover:(text-main-light dark:text-main)",
      "tag-container": "flex items-center gap-2",
    //   "link-dark": "hover:text-blue-900",
      "wrapper": "px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto",
    //   "time": "text-sm",
      "input-group-container": "grid gap-2",
      "input-group-label-container": "px-4 flex items-center justify-between",
      "input-group-label": "text-top-light dark:text-top",
    //   "input-group-input": "p-4 | outline-none border-b-2 border-neutral-200 font-tinos text-neutral-700 text-base lg:text-lg placeholder-text-neutral-400 focus:border-blue-600",
      "input-group-error": "px-4 text-placeholder-color text-xs",
      "form-section": "grid gap-4"
    //   "button-form": "relative px-8 h-12 | bg-white outline-none uppercase font-roboto font-semibold tracking-widest",
    //   "button-form--submit": "border-b-4 border-neutral-700 text-neutral-700 hover:(border-black text-black) focus:(border-blue-600 text-blue-600)",
    //   "button-form--side": "border-b-2 border-neutral-600 text-neutral-600 hover:(border-black text-black) focus:(border-blue-600 text-blue-600)",
    //   "button-form-icon": "absolute right-8 top-1/2 transform -translate-y-1/2",
    },
    // // DYNAMIC
    // [/^button-link-(.*)$/, (match) => {
    //   return f("h-8 px-4 bg-transparent outline-none border-2 border-transparent text-{0}-600 focus:(bg-{0}-50 border-{0}) hover:text-{0}-300", match[1]);
    // }],
    // // tag-link-big
    // [/^tag-link-(.*)$/, (match) => {
    //   return f("h-8 px-3 grid place-content-center bg-transparent text-{0}-600 uppercase font-semibold text-xs outline-none border-2 border-{0}-100 hover:bg-{0}-50 focus:(border-{0}-600 bg-{0}-50)", match[1]);
    // }]
  ],
  theme: {
    colors: {
      // GEO-REACH
      "accent": "#FB923C",
      "accent-light": "#D97706",
      // SITE-LOGL | CATEGORIES
      "main": "#38BDF8",
      "main-light": "#0284C7",
      // TITLES
      "top": "#FFFFFF",
      "top-light": "#000000",
      // FIXED-HEADER | ROUNDED-BAR
      "bot": "#000000",
      "bot-light": "#FFFFFF",
      // SITE-BACKGROUND
      "bg-color": "#0A0A0A",
      "bg-color-light": "#F5F5F5",
      // BUTTON-BACKGROUND { neutral-900 | neutral-300 }
      "button-bg-color": "#171717",
      "button-bg-color-light": "#D4D4D4",
      // TEXT { neutral-200 | neutral-800 }
      "text-color": "#E5E5E5",
      "text-color-light": "#262626",
      // LABEL { neutral-400 | neutral-600 }
      "text-color-side": "#A3A3A3",
      "text-color-side-light": "#525252",
      "muted": "#737373"
    }
  },
  transformers: [
    transformerVariantGroup(),
    transformerDirectives({ applyVariable: ["--uno"] })
  ],
  presets: [
    PresetUno(),
    PresetWebFont({
      provider: 'google',
      fonts: {
        jetbrains: "JetBrains Mono",
        roboto: ["Roboto Condensed", "Roboto Condensed:400,500,600,700,800,900"],
        tinos: "Tinos",
      }
    })
  ]
})