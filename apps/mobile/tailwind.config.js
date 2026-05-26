const sharedConfig = require("@titiptrip/config");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{native.tsx,native.ts,tsx,ts}"
  ],
  presets: [sharedConfig],
  theme: {
    extend: {},
  },
  plugins: [],
};
