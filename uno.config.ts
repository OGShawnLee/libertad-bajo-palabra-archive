import PresetWebFont from "unocss/preset-web-fonts"
import PresetUno from "unocss/preset-uno"
import { defineConfig } from 'unocss/vite'

export default defineConfig({
  presets: [
    PresetUno(),
    PresetWebFont({
      provider: 'google',
      fonts: {
        raleway: "Raleway",
        merri: "Merriweather",
      }
    })
  ]
})