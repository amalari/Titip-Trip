import type { Config } from 'tailwindcss';
import sharedConfig from '@titiptrip/config';

export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{web.tsx,web.ts,tsx,ts}"
  ],
  presets: [sharedConfig],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
