import dsPreset from 'custom-design-system'

/** @type {import('tailwindcss').Config} */
export default {
  presets: [dsPreset],
  content: [
    'app/**/*.{vue,ts}',
    'shared/**/*.{vue,ts}',
  ],
}
