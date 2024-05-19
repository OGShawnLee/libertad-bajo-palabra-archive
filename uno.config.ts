import { defineConfig } from 'unocss';

export default defineConfig({
  safelist: ["text-neutral-800", "text-green-800", "text-orange-800", "text-red-800"],
  theme: {
    fontFamily: {
      "merry": "Merriweather, sans-serif",
      "inter": "'Inter', sans-serif",
    }
  }
});