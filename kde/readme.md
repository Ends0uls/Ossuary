# Ossuary — KDE Plasma

Full KDE Plasma 6 theme — global theme, color scheme, desktop theme, Aurorae window decorations, Konsole color scheme and profile, and splash screen.

## Install

1. Download `ossuary-kde.zip` from the /kde directory

2. Extract it into your local KDE data directory:

   ```sh
   unzip ossuary-kde.zip -d ~/.local/share/
   ```

3. Open **System Settings → Appearance → Global Theme** and select **Ossuary**.

4. For Konsole, go to **Settings → Manage Profiles**, select the **Ossuary** profile, and set it as default.

Log out and back in if anything doesn't apply immediately.

## What's in the zip

The zip mirrors the `~/.local/share/` directory structure so it extracts right into place:

- `color-schemes/Ossuary.colors` — application color scheme
- `plasma/desktoptheme/Ossuary/` — Plasma desktop theme (panel, widgets)
- `plasma/look-and-feel/org.ossuary.desktop/` — global theme wrapper + splash screen
- `aurorae/themes/Ossuary/` — window decorations (title bar, close/min/max buttons)
- `konsole/Ossuary.colorscheme` — terminal colors
- `konsole/Ossuary.profile` — terminal profile

## Uninstall

```sh
rm ~/.local/share/color-schemes/Ossuary.colors
rm -rf ~/.local/share/plasma/desktoptheme/Ossuary
rm -rf ~/.local/share/plasma/look-and-feel/org.ossuary.desktop
rm -rf ~/.local/share/aurorae/themes/Ossuary
rm ~/.local/share/konsole/Ossuary.colorscheme
rm ~/.local/share/konsole/Ossuary.profile
```

Switch to another global theme in System Settings first.
