export const APP_THEMES = [
  {
    id: "sage",
    label: "Sage",
    description: "Default print-tech paper",
    swatch: {
      paper: "oklch(0.92 0.018 130)",
      ink: "oklch(0.22 0.035 150)",
      accent: "oklch(0.65 0.19 45)",
    },
  },
  {
    id: "fog",
    label: "Fog",
    description: "Cool slate paper",
    swatch: {
      paper: "oklch(0.91 0.012 240)",
      ink: "oklch(0.24 0.03 250)",
      accent: "oklch(0.65 0.19 45)",
    },
  },
  {
    id: "ink",
    label: "Ink",
    description: "Forest night ledger",
    swatch: {
      paper: "oklch(0.2 0.03 150)",
      ink: "oklch(0.93 0.015 130)",
      accent: "oklch(0.72 0.17 50)",
    },
  },
  {
    id: "carbon",
    label: "Carbon",
    description: "Deep charcoal sheet",
    swatch: {
      paper: "oklch(0.16 0.012 150)",
      ink: "oklch(0.92 0.01 130)",
      accent: "oklch(0.74 0.16 50)",
    },
  },
  {
    id: "system",
    label: "System",
    description: "Match device setting",
    swatch: {
      paper: "oklch(0.92 0.018 130)",
      ink: "oklch(0.2 0.03 150)",
      accent: "oklch(0.65 0.19 45)",
    },
  },
] as const;

export type AppThemeId = (typeof APP_THEMES)[number]["id"];

export const APP_THEME_IDS = APP_THEMES.map((t) => t.id) as [
  AppThemeId,
  ...AppThemeId[],
];

export function isAppThemeId(value: string): value is AppThemeId {
  return APP_THEME_IDS.includes(value as AppThemeId);
}

/** next-themes `value` map — dark themes also get `.dark` for existing variants. */
export const APP_THEME_CLASS_MAP = {
  sage: "theme-sage",
  fog: "theme-fog",
  ink: "theme-ink dark",
  carbon: "theme-carbon dark",
  // System resolves to these keys:
  light: "theme-sage",
  dark: "theme-ink dark",
  system: "system",
} as const;
