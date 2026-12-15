import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";

// Tema "Overprint" de Hallmark llevado a Astryx: tinta casi negra sobre papel
// periódico, esquinas rectas, sin sombras. El color de cada pack vive en la
// página (src/styles/tokens.css), no en los controles.
export const batidoTheme = defineTheme({
  name: "batido",
  extends: neutralTheme,
  typography: {
    body: { family: "Nunito Sans", fallbacks: "system-ui, sans-serif" },
    heading: {
      family: "Fredoka",
      fallbacks: "ui-rounded, system-ui, sans-serif",
    },
  },
  radius: { base: 4, multiplier: 2 },
  tokens: {
    "--color-accent": "oklch(17% 0.008 60)",
    "--color-on-accent": "oklch(97% 0.01 92)",
    "--color-background-body": "oklch(91.5% 0.014 92)",
    "--color-background-surface": "oklch(95% 0.01 92)",
    "--color-background-card": "oklch(95% 0.01 92)",
    "--color-background-muted": "oklch(87.5% 0.018 90)",
    "--color-text-primary": "oklch(17% 0.008 60)",
    "--color-text-secondary": "oklch(38% 0.012 70)",
    "--color-border": "oklch(70% 0.02 85)",
    "--color-border-control": "oklch(17% 0.008 60)",
    "--shadow-low": "none",
    "--shadow-med": "none",
  },
  components: {
    button: {
      // Botón de WhatsApp: verde oscuro para que el texto blanco pase AA (5,4:1).
      "variant:whatsapp": {
        backgroundColor: "#117a3f",
        color: "#ffffff",
      },
    },
  },
});

export const colorModes = ["light"];
