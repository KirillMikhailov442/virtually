import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const webConfig = defineConfig({
  theme: {
    tokens: {
      fonts: {
        body: { value: '"Inter Variable", system-ui, sans-serif' },
        heading: { value: '"Inter Variable", system-ui, sans-serif' },
      },
    },
    semanticTokens: {
      colors: {
        app: {
          bg: { value: { _light: '#f5f5f7', _dark: '#121315' } },
          card: { value: { _light: '#ffffff', _dark: '#1d1e20' } },
          fg: { value: { _light: '#1a1b1e', _dark: '#e8e8ea' } },
          muted: { value: { _light: '#5c5e64', _dark: '#a2a3a7' } },
          line: { value: { _light: '#dcdde1', _dark: '#333438' } },
          lineSoft: { value: { _light: '#e7e8eb', _dark: '#2c2d31' } },
          hover: { value: { _light: '#e9eaee', _dark: '#2a2b2e' } },
          btn: { value: { _light: '#e6e7ea', _dark: '#2e2f33' } },
          outline: { value: { _light: '#c4c6cc', _dark: '#3a3b3f' } },
          field: { value: { _light: '#ffffff', _dark: '#141517' } },
          danger: { value: { _light: '#c0222e', _dark: '#ff7b82' } },
          accent: { value: '#1b66c2' },
          accentHover: { value: '#1660b8' },
          onAccent: { value: '#ffffff' },
          brandBg: { value: '#14321b' },
          brandFg: { value: '#25d94a' },
          avatarBg: { value: '#d98daa' },
          avatarFg: { value: '#1a1013' },
          badgeFg: { value: '#141416' },
        },
      },
    },
  },
});

export const webSystem = createSystem(defaultConfig, webConfig);
