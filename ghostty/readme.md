# Ossuary — Ghostty

Terminal color theme for [Ghostty](https://ghostty.org/).

## Install

1. Create the custom themes directory if it doesn't exist:

   ```sh
   mkdir -p ~/.config/ghostty/themes
   ```

2. Copy the theme file into it:

   ```sh
   cp Ossuary ~/.config/ghostty/themes/
   ```

3. Add this line to your Ghostty config (`~/.config/ghostty/config`):

   ```
   theme = Ossuary
   ```

4. Reload with `Ctrl+Shift+,` or restart Ghostty.

## Uninstall

Remove the theme file and the `theme` line from your config:

```sh
rm ~/.config/ghostty/themes/Ossuary
```
