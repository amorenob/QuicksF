import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import esES from "@astryxdesign/core/locales/es-ES.generated.js";
import { themes, defaultThemeSlug, themeModes } from "../astryx-themes";

/**
 * Tema de Astryx (formularios, botones, selector de plan y resumen) en español.
 * Vive aparte para que el escenario de packs cargue sin esperar a Astryx.
 */
export function ConTema({ children }: { children: ReactNode }) {
  return (
    <InternationalizationProvider locale="es-CO" messages={{ "es-CO": esES }}>
      <Theme
        theme={themes[defaultThemeSlug]}
        mode={themeModes[defaultThemeSlug] ?? "light"}
      >
        {children}
      </Theme>
    </InternationalizationProvider>
  );
}
