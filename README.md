# Nu-lled Sunbird plugins

JavaScript plugins for [Sunbird](https://github.com/sunbird-tools/sunbird), the client mod for Discord Phoenix.

| [SelectableBios](./selectable-bios.js) | Makes user profile bios ("About Me") selectable and copyable |

## Install

**From URL (recommended):**

1. Copy the plugin's raw URL:
   ```text
   [https://raw.githubusercontent.com/](https://raw.githubusercontent.com/)<your-username>/<your-repo>/main/selectable-bios.js](https://raw.githubusercontent.com/Nu-lled/Selectable-Bios-Sunbird/refs/heads/main/selectable-bios.js)
In Discord, open Settings → Sunbird → Plugins, paste the URL, and install.

Turn the plugin on.

From file:

Download selectable-bios.js from this repo

In Discord, open Settings → Sunbird → Plugins → Install from file and pick the .js file.

Turn the plugin on.

To update, reinstall from the same URL or newer .js file—it replaces the old version.

Plugins installed from a file or URL show as unverified: that's normal. Every plugin here is a single readable .js file, so you can inspect exactly what it does before installing.

Development
No build step or Rust toolchain needed—each plugin is plain JavaScript running directly in Sunbird's QuickJS runtime.

Permissions are declared at the top of each file via // @permissions (SelectableBios only uses hooks).

Credits
SelectableBios — ported from the Valenced community plugin.

License
MIT
