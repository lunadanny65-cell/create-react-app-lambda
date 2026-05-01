/** FireBreak Pro — Precision Strata constants */

export const APP_NAME = "FireBreak Pro" as const;
export const ESTIMATOR_NAME = "Precision Strata" as const;

/** 10% Waste Rule multiplier applied to all material calculations. */
export const WASTE_RULE_MULTIPLIER = 1.10;
export const WASTE_RULE_PERCENT = 10;

/** Only permitted cut style for professional outputs. */
export const PERMITTED_CUT_STYLE = "Standard Cut" as const;

/** Labor base rate (USD per hour). */
export const BASE_LABOR_RATE = 100;

/** Hours per work-week for time estimation. */
export const HOURS_PER_WEEK = 40;

/** Brand colors — Fire-Red + Obsidian Black high-contrast industrial theme. */
export const BRAND_COLORS = {
  primary: "#FF3C00",      // Fire-Red
  background: "#0B0B0B",   // Obsidian Black
  accent: "#FF6B35",       // Fire-Red lighter variant
  surface: "#141414",      // Card / panel surface
  border: "#2A2A2A",       // Subtle border on dark bg
  text: "#E5E5E5",         // Primary text on dark bg
  textMuted: "#999999",    // Secondary / muted text
} as const;
