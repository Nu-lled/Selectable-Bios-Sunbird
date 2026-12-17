# Selectable-Bios

JavaScript plugins for [Sunbird](https://github.com/sunbird-tools/sunbird), the client mod for Discord Phoenix, ported from [Valenced](https://github.com/Valenced/valenced)

| Plugin | What it does |
| :--- | :--- |
| [SelectableBios](./selectable-bios.js) | Makes user profile bios ("About Me") selectable and copyable |

## Install

### From URL (recommended)

1. Copy the plugin's raw URL:
   ```text
   [https://raw.githubusercontent.com/Nu-lled/Selectable-Bios-Sunbird/refs/heads/main/selectable-bios.js](https://raw.githubusercontent.com/Nu-lled/Selectable-Bios-Sunbird/refs/heads/main/selectable-bios.js)
   ```
2. In Discord, open **Settings → Sunbird → Plugins**, paste the URL, and install.
3. Turn the plugin **on**.

### From file

1. Download `selectable-bios.js` from this repo
2. In Discord, open **Settings → Sunbird → Plugins → Install from file** and pick the `.js` file.
3. Turn the plugin **on**.

To update, reinstall from the same URL or newer `.js` file—it replaces the old version.

> Plugins installed from a file or URL show as unverified: that's normal. Every plugin here is a single readable `.js` file, so you can inspect exactly what it does before installing.

## Development

No build step or Rust toolchain needed—each plugin is plain JavaScript running directly in Sunbird's QuickJS runtime.

- Permissions are declared at the top of each file via `// @permissions` (`SelectableBios` only uses `hooks`).

## Credits

- **SelectableBios** — ported from the [Valenced community plugin](https://github.com/Valenced/valenced-community-plugins).

## License

MIT
