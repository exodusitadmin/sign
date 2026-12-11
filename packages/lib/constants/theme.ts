import type { TCssVarsSchema } from '../types/css-vars';

/**
 * !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 *
 * KEEP THIS FILE IN SYNC WITH `packages/ui/styles/theme.css`.
 *
 * These are the light-mode default values for the CSS custom properties
 * defined under `:root` in the theme stylesheet, exposed here as hex strings
 * so they can be used as defaults for colour-picker UI components and other
 * places that don't render through CSS variables.
 *
 * If you change a value in `theme.css`, update it here too. There is NO
 * automated check linking the two files; they have drifted historically
 * and will drift again unless you update both.
 *
 * Computed via `colord({ h, s, l }).toHex()` — see the inline HSL comments
 * for the source-of-truth values from `theme.css`.
 *
 * !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 */
export const DEFAULT_BRAND_COLORS = {
  background: '#fafaf7', //              60 23.1% 97.5%
  foreground: '#0a0a0a', //              0 0% 3.9%
  muted: '#f2f2ee', //                   60 13.3% 94.1%
  mutedForeground: '#5c5f6b', //         228 7.5% 39%
  popover: '#ffffff', //                 0 0% 100%
  popoverForeground: '#0a0a0a', //       0 0% 3.9%
  card: '#ffffff', //                    0 0% 100%
  cardBorder: '#dedfd8', //              68.6 9.9% 86.1%
  cardForeground: '#0a0a0a', //          0 0% 3.9%
  fieldCard: '#eef4fd', //               216 78.9% 96.3%
  fieldCardBorder: '#4a8aef', //         216.7 83.8% 61.4%
  fieldCardForeground: '#0a0a0a', //     0 0% 3.9%
  widget: '#ffffff', //                  0 0% 100%
  widgetForeground: '#0a0a0a', //        0 0% 3.9%
  border: '#dedfd8', //                  68.6 9.9% 86.1%
  input: '#5c5f6b', //                   228 7.5% 39%
  primary: '#0a0a0a', //                 0 0% 3.9%
  primaryForeground: '#ffffff', //       0 0% 100%
  secondary: '#f2f2ee', //               60 13.3% 94.1%
  secondaryForeground: '#0a0a0a', //     0 0% 3.9%
  accent: '#4a8aef', //                  216.7 83.8% 61.4%
  accentForeground: '#0a0a0a', //        0 0% 3.9%
  destructive: '#a33b3b', //             0 46.8% 43.5%
  destructiveForeground: '#ffffff', //   0 0% 100%
  ring: '#2f6fdb', //                    217.7 70.5% 52.2%
  warning: '#9a6a1c', //                 37.1 69.2% 35.7%
  envelopeEditorBackground: '#fafaf7', //60 23.1% 97.5%
  // `cardBorderTint` is intentionally excluded from the colour-picker UI:
  // unlike the rest of these tokens it is consumed via `rgb(var(--token))`
  // (not `hsl(...)`) and stored as raw RGB triplets in `theme.css`. It does
  // not flow through `toNativeCssVars` and is not user-customisable from the
  // branding form. `radius` is a length, not a colour, so it lives in
  // `DEFAULT_BRAND_RADIUS` below.
} as const satisfies Record<keyof Omit<TCssVarsSchema, 'radius' | 'cardBorderTint'>, string>;

export const DEFAULT_BRAND_RADIUS = '0rem';
