import { defineConfig } from 'unocss/vite'
import { presetUno, presetWebFonts } from 'unocss'

export default defineConfig({
  shortcuts: {
    "button": "outline-none rounded-0.75",
    "button--rectangle": "px-8 py-3",
    "button--square": "size-9 grid place-content-center",
    "button--text": "uppercase text-xs font-roboto font-semibold tracking-widest",
    "button--main": "bg-blue-600 text-white focus:(bg-white text-blue-600 ring-2 ring-blue-600) hover:(bg-blue-300)",
    "button--side": "bg-neutral-100 text-neutral-600 focus:(bg-white text-neutral-600 ring-2 ring-neutral-600) hover:(bg-neutral-200)",
    "textarea": "p-3 bg-neutral-100 outline-none rounded-md placeholder-neutral-400 text-neutral-900 focus:(ring-2 ring-neutral-600)",
    "dashboard-link": "h-9 px-4 grid place-content-center rounded-0.75 text-neutral-400 hover:(text-black bg-neutral-100) focus:(ring-2 ring-black)"
  },
  presets: [
    presetUno(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        "roboto": ["Roboto", "Roboto:300,400,500,700,900"],
        "lato": "Lato",
        "raleway": "Merriweather",
        "lora": "Lora",
      }
    }),
  ]
})