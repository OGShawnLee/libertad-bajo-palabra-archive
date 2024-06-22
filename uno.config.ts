import PresetWebFont from "unocss/preset-web-fonts"
import PresetUno from "unocss/preset-uno"
import { defineConfig } from 'unocss/vite'

export default defineConfig({
  shortcuts: {
    "fixed-header": "fixed inset-x-0 top-0 z-10 bg-white border-b-2 border-neutral-200",
    "link": "font-medium hover:text-blue-500",
    "link-dark": "hover:text-blue-900",
    "wrapper": "px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto",
    "time": "text-sm font-jetbrains"
  },
  presets: [
    PresetUno(),
    PresetWebFont({
      provider: 'google',
      fonts: {
        jetbrains: "JetBrains Mono",
        raleway: "Raleway",
        merri: "Merriweather",
      }
    })
  ]
})