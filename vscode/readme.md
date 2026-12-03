# Ossuary — VS Code / VSCodium

## Install

1. Download `ossuary-vscode.zip`
2. Extract it to your extensions directory:

   **Linux (VS Code):**
   ```
   unzip ossuary-vscode.zip -d ~/.vscode/extensions/
   ```

   **Linux (VSCodium):**
   ```
   unzip ossuary-vscode.zip -d ~/.vscode-oss/extensions/
   ```

   **macOS:**
   ```
   unzip ossuary-vscode.zip -d ~/.vscode/extensions/
   ```

   **Windows (PowerShell):**
   ```
   Expand-Archive ossuary-vscode.zip -DestinationPath "$env:USERPROFILE\.vscode\extensions\"
   ```

3. Restart VS Code / VSCodium
4. `Ctrl+K Ctrl+T` → select **Ossuary**

## Uninstall

Delete the extension folder:

```
rm -rf ~/.vscode/extensions/ossuary
```

Or for VSCodium:

```
rm -rf ~/.vscode-oss/extensions/ossuary
```
