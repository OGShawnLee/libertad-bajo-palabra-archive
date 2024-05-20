import { defineConfig } from 'unocss';

export default defineConfig({
  shortcuts: {
    "button-black": "w-full px-12 h-12 bg-black font-medium font-inter text-white rounded-md shadow-lg hover:bg-light-900 hover:text-black focus:bg-light-900 focus:text-black",
    "button-square": "size-9 grid place-content-center bg-light-500 shadow-md rounded-md text-black hover:bg-light-200"
  },
  safelist: ["text-neutral-800", "text-green-800", "text-orange-800", "text-red-800"],
  theme: {
    fontFamily: {
      "merry": "Merriweather, sans-serif",
      "inter": "'Inter', sans-serif",
    }
  }
});