# Ossuary

A dark theme built around bone, old blood, and brass. Designed to feel like something dug up — mechanical and haunting, not sterile.

![bone](https://img.shields.io/badge/bone-%23d4c8b0?style=flat-square&color=d4c8b0) ![old blood](https://img.shields.io/badge/old_blood-%239b3a3a?style=flat-square&color=9b3a3a) ![brass](https://img.shields.io/badge/brass-%23c9a84c?style=flat-square&color=c9a84c) ![ash](https://img.shields.io/badge/ash-%231a1613?style=flat-square&color=1a1613)

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Ash | `#1a1613` | Primary background |
| Charred | `#211e1a` | Elevated surfaces |
| Crypt | `#15120f` | Inset / recessed areas |
| Bone | `#d4c8b0` | Primary text |
| Weathered Bone | `#9e8e76` | Muted / secondary text |
| Brass | `#c9a84c` | Accents, links, active states |
| Old Blood | `#9b3a3a` | Danger, errors, destructive actions |
| Tarnished | `#7a8a4a` | Success, additions |
| Amber Bone | `#c9944c` | Warnings, attention |
| Dried Marrow | `#8b6b7a` | Done / merged states |
| Faded Blood | `#a85a5a` | Sponsors, secondary emphasis |
| Grave Dust | `#3d3630` | Borders, dividers |
| Worn Stone | `#5a4e42` | Emphasized borders, strong dividers |

## Themes

### KDE Plasma

Full KDE global theme — color scheme, Plasma theme, window decorations, and application colors.

📁 `kde/`

- `ossuary.colors` — KDE color scheme
- `plasma/` — Plasma desktop theme
- `aurorae/` — Window decoration theme

### Equibop (Discord)

Custom CSS theme for the [Equibop](https://github.com/Equicord/Equibop) Discord client.

📁 `equibop/`

### GitHub (Userscript)

Userscript that overrides GitHub's CSS variables to apply Ossuary across the entire site. Works with any GitHub color mode setting. Install with Violentmonkey or Tampermonkey.

📁 `github/`

- `ossuary-github.user.js`

## Installation

### KDE

Copy the theme directories into your local KDE theme paths:

```
~/.local/share/color-schemes/ossuary.colors
~/.local/share/plasma/desktoptheme/ossuary/
~/.local/share/aurorae/themes/ossuary/
```

Then select Ossuary in System Settings → Appearance.

### Equibop

Place the CSS file in your Equibop themes directory and enable it in settings.

### GitHub

Install a userscript manager ([Violentmonkey](https://violentmonkey.github.io/) recommended), then add `ossuary-github.user.js`.

## Contributing

If you port Ossuary to another platform, open a PR. Keep it consistent with the palette table above.

## License

MIT
