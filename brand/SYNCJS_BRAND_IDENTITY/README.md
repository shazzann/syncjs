# SyncJS Brand Identity

Official brand asset kit for **SyncJS**.

## Folder Structure

- `02_Logo_Files/` — Exported logos on `1080×1080` square artboards:
  - `01_Primary_Logo/` — Modular mark + `SyncJS` horizontal wordmark lockup
  - `02_Secondary_Logo/` — `SyncJS` wordmark only
  - `03_Logo_Mark/` — Standalone 3-piece geometric mark
- `03_Logo_Construction/` — Modular construction grid (`1080×1080` SVG/PNG/JPG)
- `04_Brand_Elements/` — Color palette, typography spec, brand pattern, and `Fonts/` (`Geist`, `Geist Mono`, `OFL.txt`)
- `05_Brand_Applications/` — 9 high-resolution application mockups
- `06_Logo_Animations/` — 4 MP4 logo reveal animations
- `07_Source_Files/` — `SyncJS_Logo_Master.vectorcraft` (VectorCraft 0.25.2 master file)

## File Naming Convention

- **Solid backgrounds** (`1080×1080` `.svg`, `.png`, `.jpg`):
  - `*_Light.*` — Dark `#172B2D` artwork on light `#F5FAFA` Canvas background
  - `*_Dark.*` — Light `#F5FAFA` artwork on dark `#172B2D` Ink background
- **Transparent backgrounds** (`1080×1080` `.svg`, `.png`):
  - `*_On-Light_Transparent.*` — Dark `#172B2D` artwork for light backgrounds
  - `*_On-Dark_Transparent.*` — Light `#F5FAFA` artwork for dark backgrounds

## Color Tokens

Surface balance: **75% Canvas · 12% Ink · 8% Brand Teal · 5% Accent**

| Token | Hex | Usage |
| --- | --- | --- |
| Brand Teal | `#123B40` | Primary brand surface / actions |
| Ink | `#172B2D` | Primary text and dark artwork |
| Link Teal | `#06767A` | Links, focus rings, `JS` accent |
| Signal | `#16B8B0` | Accent / status indicator |
| Highlight | `#BCEAE5` | Soft tint / highlight |
| Ink Muted | `#557276` | Secondary text and labels |
| Canvas | `#F5FAFA` | Primary light background / light artwork |
| Brand Gradient | `#123B40 → #16B8B0` | Accent gradient |

## Typography

- **Primary Sans:** `Geist` — Headings and body text. Use Medium (`500`) with tight tracking; avoid bold (`600`/`700`).
- **Secondary Mono:** `Geist Mono` — Labels, numbers, tech stacks, and `JS` accents. Keep labels lowercase (never all caps).
- **License:** SIL Open Font License (`04_Brand_Elements/Fonts/OFL.txt`).

## Known Notes

- `06_Logo_Animations/SyncJS_Logo-Animation_04_Light-Typing-Tagline.mp4` currently contains a typo in its typed tagline (`>prosk software that holds up.`) and should be regenerated as `>software that holds up.` before publishing.
