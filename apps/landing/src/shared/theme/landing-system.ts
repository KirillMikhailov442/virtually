import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const landingConfig = defineConfig({
  theme: {
    tokens: {
      fonts: {
        body: { value: '"Inter Variable", system-ui, sans-serif' },
        heading: { value: '"Inter Variable", system-ui, sans-serif' },
      },
    },
    semanticTokens: {
      colors: {
        landing: {
          surface: { value: { _light: "#ffffff", _dark: "#18181b" } },
          foreground: { value: { _light: "#18181b", _dark: "#fafafa" } },
          muted: { value: { _light: "#52525b", _dark: "#a1a1aa" } },
          line: { value: { _light: "#e4e4e7", _dark: "#27272a" } },
          accent: { value: "#2563eb" },
          accentHover: { value: "#1d4ed8" },
        },
      },
    },
  },
});

export const landingSystem = createSystem(defaultConfig, landingConfig);
