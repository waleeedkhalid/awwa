# AWWA Design System

Extracted from `apps/app/src`. Source of truth is code; update this file when it changes.

- Tokens: `constants/theme.ts`
- Theme hook: `hooks/use-theme.ts` (picks `Colors.light` / `Colors.dark` by color scheme)
- Components: `components/` (`themed-text`, `themed-view`, `card`, `chip`)
- Copy and locale: `lib/i18n.ts`, `lib/session.tsx`

Rule: never hardcode colors, spacing or fonts. Use `useTheme()`, `Spacing` and `Fonts`.

## Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `text` | `#1E2A16` | `#FBF3C4` | Primary text |
| `background` | `#FFFBE3` | `#161C11` | Screen background |
| `backgroundElement` | `#FFF2A0` | `#222B1A` | Cards, chips (unselected) |
| `backgroundSelected` | `#EBDE85` | `#303B25` | Selected or pressed surfaces |
| `textSecondary` | `#5B6648` | `#B9BA9A` | Labels, captions |
| `accent` | `#7D9C65` | `#7D9C65` | Primary action, selected chip, accent card |
| `accentText` | `#1E2A16` | `#141A0F` | Text on `accent` |
| `danger` | `#B93636` | `#D95B5B` | Errors, unsafe states |
| `warning` | `#FF9C4C` | `#FF9C4C` | Cautions |

Notes:
- Always pair `accent` backgrounds with `accentText`.
- `linkPrimary` text uses `Colors.light.accent` directly, so it does not switch in dark mode.

## Typography

Font families (`Fonts`): `sans`, `serif`, `rounded`, `mono`. iOS uses system designs, Android uses generic names, web uses CSS vars `--font-display`, `--font-serif`, `--font-rounded`, `--font-mono`.

`ThemedText` `type` variants:

| Type | Size / line height | Weight |
|---|---|---|
| `title` | 48 / 52 | 600 |
| `subtitle` | 32 / 44 | 600 |
| `default` | 16 / 24 | 500 |
| `small` | 14 / 20 | 500 |
| `smallBold` | 14 / 20 | 700 |
| `link` | 14 / 30 | n/a |
| `linkPrimary` | 14 / 30, accent color | n/a |
| `code` | 12, mono | 500 (700 on Android) |

Color via `themeColor` prop (any color token). Default is `text`.

## Spacing and layout

`Spacing`: `half` 2, `one` 4, `two` 8, `three` 16, `four` 24, `five` 32, `six` 64.

- `MaxContentWidth` = 800 (center content on web).
- `BottomTabInset` = 50 on iOS, 80 on Android, 0 on web.
- Card padding `three`, radius `three`, gap `two`.
- Chip: padding `three` horizontal, `two` vertical, fully rounded (radius 999).

## Components

### ThemedView
`<ThemedView type="backgroundElement">`. `type` is any color token and sets the background. Default `background`.

### ThemedText
See typography above. Props: `type`, `themeColor`.

### Card
`<Card title? tone?>`. Surface is `backgroundElement`.
- `tone="accent"`: filled `accent`, title uses `accentText`.
- `tone="danger" | "warning"`: 2px border in that color.
- Title is `smallBold`, `textSecondary` (unless accent tone).

### Stat (exported from `card.tsx`)
`<Stat label value>`. `small` secondary label above a `subtitle` value. `flex: 1`, min width 140, so stats wrap in rows.

### Chip
`<Chip label selected onPress>`. Unselected: `backgroundElement` + `text`. Selected: `accent` + `accentText`. Label is `small`.

## Bilingual and RTL (Arabic + English)

- All user-facing strings live in `lib/i18n.ts` as `{ en, ar }` pairs. Never inline copy.
- `locale === 'ar'` sets `isRTL`. On web it sets `document.documentElement.dir`. On native it calls `I18nManager.forceRTL`, which applies on the next app launch.
- Prefer logical layout (flex row direction, `start`/`end`) over left/right. Test every screen in both locales.

## Rules for new UI

1. Build from the components above before adding new ones.
2. Colors from tokens only, and check both light and dark.
3. Spacing from `Spacing` only.
4. Every string needs `en` and `ar`.
5. Every user-facing feature ships with its PostHog funnel events (see `CLAUDE.md`).

## Not yet defined

No tokens exist for border radius scale, shadows, elevation, motion, or icon sizing. Radius currently reuses `Spacing.three` and chips use 999. Add tokens to `theme.ts` before using new values.
