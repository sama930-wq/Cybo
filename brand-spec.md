# NEXO site brand spec

## Brand assets
- Mark: `src/components/Logo.jsx` — dimensional gold medallion with the face-centered `src/assets/rafiq-avatar.webp`; the NEXO wordmark sits beside it.
- Mascot: `src/assets/rafiq-flight.webp` (complete transparent flight pose) and the vetted clean expressions `rafiq-happy-clean.webp`, `rafiq-surprised-clean.webp`, and `rafiq-thinking-clean.webp` in `src/assets/`.
- Game art: `src/assets/keyart.webp`, `src/assets/amr.webp`, `src/assets/abla.webp`, and `src/assets/hako.webp`.
- Current interface previews: `../docs/previews/`.

## Palette and typography
- Primary dark: `#07061A`; raised dark: `#0D0A26`; violet: `#1B1240`.
- Gold: `#F5C24B`; teal: `#34E0FF`; green: `#4BE3A0`; cream: `#FFF6E8`.
- Light sections use warm paper tones around `#F5EFE5` and ink `#202039`.
- Arabic/body font: Cairo with system sans-serif fallbacks; wordmark: Georgia/Times serif.

## Layout and motion
- Arabic-first; page direction follows selected language (RTL Arabic, LTR English).
- Preserve the alternating dark/light editorial sections and NEXO logo frame.
- Text entry motion is a one-time, opacity-only reveal after the opening sequence; only Rafiq moves spatially between the left and right safe edges. Respect `prefers-reduced-motion`.
