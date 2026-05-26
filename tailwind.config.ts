import dsPreset from 'custom-design-system/src/tailwind/preset.mjs'

/** @type {import('tailwindcss').Config} */
export default {
  presets: [dsPreset],
  content: [
    'app/**/*.{vue,ts}',
    'shared/**/*.{vue,ts}',
  ],
}
