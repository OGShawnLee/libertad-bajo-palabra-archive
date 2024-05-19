import defineConfig from 'unocss/vite';

export default defineConfig({
  safelist: ['text-gray-400', 'text-lime-400', 'text-orange-400', 'text-rose-400'],
  theme: {
    fontFamily: {
      "inter": "Inter, sans-serif"
    }
  }
});