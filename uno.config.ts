import PresetWebFont from "unocss/preset-web-fonts"
import PresetUno from "unocss/preset-uno"
import { defineConfig } from 'unocss/vite'

export default defineConfig({
  shortcuts: {
    "article-collection": "grid sm:grid-cols-2 lg:grid-cols-3 gap-8",
    "fixed-header": "fixed inset-x-0 top-0 z-10 bg-white border-b-2 border-neutral-200",
    "link": "font-medium hover:text-blue-500",
    "link-dark": "hover:text-blue-900",
    "wrapper": "px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto",
    "time": "text-sm",
    "input-group-container": "grid gap-2",
    "input-group-label-container": "px-4 flex items-center justify-between",
    "input-group-label": "text-lg text-black",
    "input-group-input": "p-4 | outline-none border-b-2 border-neutral-200 font-tinos text-neutral-700 text-base lg:text-lg placeholder-text-neutral-400 focus:border-blue-600",
    "input-group-error": "text-xs text-neutral-600",
    "button-form": "relative px-8 h-12 | bg-white outline-none uppercase font-roboto font-semibold tracking-widest",
    "button-form--submit": "border-b-4 border-neutral-700 text-neutral-700 hover:(border-black text-black) focus:(border-blue-600 text-blue-600)",
    "button-form--side": "border-b-2 border-neutral-600 text-neutral-600 hover:(border-black text-black) focus:(border-blue-600 text-blue-600)",
    "button-form-icon": "absolute right-8 top-1/2 transform -translate-y-1/2",
  },
  presets: [
    PresetUno(),
    PresetWebFont({
      provider: 'google',
      fonts: {
        jetbrains: "JetBrains Mono",
        roboto: "Roboto Condensed",
        tinos: "Tinos",
      }
    })
  ]
})