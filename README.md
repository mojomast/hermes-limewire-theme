<p align="center">
  <img src="previews/limewire-2-chat.png" width="100%" alt="Turbo Lime PRO — a retro theme for Hermes Desktop">
</p>

<h1 align="center">Turbo Lime PRO</h1>

<p align="center">
  <strong><a href="#install">Install from Git</a></strong>
  &nbsp;·&nbsp; <a href="#customization">Customize</a>
  &nbsp;·&nbsp; <a href="#controls">Controls</a>
  &nbsp;·&nbsp; <a href="#screenshots">Screenshots</a>
  &nbsp;·&nbsp; <a href="#development">Build and test</a>
</p>

<p align="center">A LimeWire-inspired interface for Hermes Desktop.</p>

An early-2000s file-sharing client shell for Hermes Desktop: blue title bar, menus, the lime logo and Search / Monitor / Library tabs, a glossy green sidebar, green-keyline panels, and a connections status bar with signal bars, gateway state and an agent-work progress bar that animates only while the agent is running.

## Requirements

- Hermes **1.1.2 or later**.
- The **redesigned Hermes Desktop shell**, which is the default.
- No build step or extra dependencies for installation.

## Install

In **Hermes Desktop**, open **Hermes Market → Plugins → Install from Git** and paste:

```text
https://github.com/mojomast/hermes-limewire-theme
```

1. Click **Review repository**, then **Install**. Make sure the Desktop component is selected.
2. If prompted, reload desktop plugins. If the theme does not appear, enable it under **Capabilities → Plugins**.
3. Open **Settings → Appearance** and select **Turbo Lime PRO**.

### Manual installation

Copy the built file into your Hermes desktop plugins folder:

```sh
git clone https://github.com/mojomast/hermes-limewire-theme.git
cd hermes-limewire-theme
mkdir -p ~/.hermes/desktop-plugins/hermes-limewire-shell
cp desktop/plugin.js ~/.hermes/desktop-plugins/hermes-limewire-shell/plugin.js
```

For a custom home, use `$HERMES_HOME/desktop-plugins/hermes-limewire-shell/plugin.js`. Hermes loads the file automatically; use **Reload desktop plugins** if needed, then select the theme in **Settings → Appearance**.

Alternatively, clone the whole repository into `~/.hermes/plugins/hermes-limewire-shell/`, run `hermes plugins enable hermes-limewire-shell`, restart Hermes Desktop and enable the plugin under **Capabilities → Plugins**. Use only one installation method.

### Update and uninstall

To update a Git installation, review the repository again in **Install from Git** and use **Advanced → Force reinstall**. To uninstall, switch to a built-in theme in **Settings → Appearance**, disable the plugin, remove its installed folder and reload desktop plugins.

## Features

- A blue title bar, lime logo, Search / Monitor / Library tabs and a glossy green sidebar.
- A connections status bar with signal bars and an agent-work progress bar that animates while the agent is running.
- Tools → Options for color schemes, fonts, density, wallpapers, optional synthesized sounds and button assignments.
- Layouts for full-size windows, 900×650 windows and narrow splits.
- Preferences saved locally, with artwork and other assets bundled into the plugin.

## Customization

### Turbo Lime Options

Open **Tools → Options…** or **Tools → Configure buttons…**. The dialog follows LimeWire's Tools > Options, with a green category list on the left:

- **Display**: color scheme (Lime green, Blue, Orange, Graphite), font (Tahoma / sans serif, Serif, Monospace), density (Compact, Normal, Spacious).
- **Wallpaper**: the kit lime waves, Silver or Plain white, with a live preview.
- **Sounds**: sounds on or off (off by default; sounds are synthesized).
- **Decorations**: show or hide the logo header, the signal bars and the progress bar.
- **Buttons**: configure buttons. Each toolbar tab, caption button, the logo and the status bar cells get a dropdown of Hermes actions.

Choices are saved through the plugin's settings (`ctx.storage`, key `prefs`) and survive a reload. **Reset to defaults** restores them. OK and Apply keep the changes; Cancel closes the dialog.

Use **Tools → Wallpaper…** (or File → Wallpaper…). The picker offers the kit backdrop plus two plain backgrounds, a sound toggle (off by default; sounds are synthesized, no audio files) and a low-decoration mode. Choices are saved locally. The plugin makes no network requests.

## Controls

Every element that looks clickable does a real Hermes action or a theme action. Items marked configurable can be remapped in **Options → Buttons**. `node tests/audit-controls.mjs` fails if any clickable-looking element the theme adds has no handler.

| Element | Default action | Configurable |
| --- | --- | --- |
| Minimize (Title bar) | Chats (back to chat) | Yes |
| Maximize (Title bar) | Toggle right sidebar | Yes |
| Close (Title bar) | Chats (back to chat) | Yes |
| File (Menu bar) | Opens the File menu | No (menu) |
| File → New chat (File menu) | New chat | No |
| File → Search chats (File menu) | Search chats | No |
| File → Wallpaper… (File menu) | Opens Options on the Wallpaper page | No |
| View (Menu bar) | Opens the View menu | No (menu) |
| View → Chats / Library / Routines / Inbox (View menu) | Opens Chats / Library / Routines / Inbox | No |
| Tools (Menu bar) | Opens the Tools menu | No (menu) |
| Tools → Settings (Tools menu) | Opens Hermes Settings | No |
| Tools → Connections (Tools menu) | Opens Connections | No |
| Tools → Options… (Tools menu) | Opens Turbo Lime Options | No |
| Tools → Configure buttons… (Tools menu) | Opens Options on the Buttons page | No |
| Tools → Wallpaper… (Tools menu) | Opens Options on the Wallpaper page | No |
| Transfers (Menu bar) | Opens the Transfers menu | No (menu) |
| Transfers → Agents / Routines (Transfers menu) | Opens Agents / Routines | No |
| Help (Menu bar) | Opens the Help menu | No (menu) |
| Help → Hermes Market (Help menu) | Opens Hermes Market | No |
| Help → Notifications (Help menu) | Opens Notifications | No |
| Turbo Lime logo (Header) | Chats (back to chat) | Yes |
| Search tab (Header tabs) | Search chats | Yes |
| Monitor tab (Header tabs) | Routines | Yes |
| Library tab (Header tabs) | Library | Yes |
| Connection cell (signal bars) (Status bar) | Connections | Yes |
| Gateway cell (Status bar) | Connections | Yes |
| Agent work cell (Status bar) | Routines | Yes |
| Chat count cell (Status bar) | Chats (back to chat) | Yes |
| Options dialog controls (category list, dropdowns, checkboxes, wallpaper choices, Reset, OK, Cancel, Apply, Close) (Turbo Lime Options) | Change or save the theme's own settings | No |

The left navigation and the chat list are Hermes's own controls and keep their normal behaviour.

Actions you can map a button to: New chat, Search chats, Command palette, Chats (back to chat), Previous chat, Next chat, Stop the agent, Agents, Connections, Library, Routines, Inbox, Notifications, Hermes Market, Settings, Files, Browser, Terminal, Toggle right sidebar, Find in page, Model picker, Attach, Focus composer, Options, Wallpaper.

## Screenshots

### Landing screen

![Turbo Lime PRO: Landing screen](previews/limewire-1-landing.png)

### Hermes Settings

![Turbo Lime PRO: Hermes Settings](previews/limewire-3-settings.png)

### Wallpaper picker

![Turbo Lime PRO: Wallpaper picker](previews/limewire-4-wallpaper.png)

### 900×650 window

![Turbo Lime PRO: 900×650 window](previews/limewire-5-900x650.png)

### Narrow split

![Turbo Lime PRO: Narrow split](previews/limewire-6-narrow-split.png)

### Theme options

![Turbo Lime PRO: Theme options](previews/limewire-7-options.png)

### Narrow view with chats open

![Turbo Lime PRO: Narrow view with chats open](previews/limewire-8-narrow-chats-open.png)

### 900-pixel-wide view with chats open

![Turbo Lime PRO: 900-pixel-wide view with chats open](previews/limewire-9-900-chats-open.png)

### Control mapping

![Turbo Lime PRO: Control mapping](previews/mapping.png)

### Theme options

![Turbo Lime PRO: Theme options](previews/settings.png)

## Development

### Build

Building requires Python 3 with Pillow and Node.js 22 or later. All build inputs are included in this repository.

```sh
git clone https://github.com/mojomast/hermes-limewire-theme.git
cd hermes-limewire-theme
python3 -m pip install Pillow
node build.mjs
```

Edit the files in `src/`, run `node build.mjs`, and commit the rebuilt `desktop/plugin.js` with your changes. The Git installer reads the built file directly.

| Path | Contents |
| --- | --- |
| `plugin.yaml` | Hermes plugin manifest. |
| `desktop/plugin.js` | Ready-to-use built plugin, committed so Git installation needs no build. |
| `src/` | Theme source, styles and bundled assets. |
| `build.mjs` | Builds the standalone plugin using only files in this repository. |
| `tests/` | Offline build checks and browser tests. |
| `previews/` | Screenshots. |
| `licenses/` | Artwork, font and sound notices. |

### Test

The offline test checks the manifest, bundle syntax, SDK imports and README links. It rebuilds the plugin in a temporary directory to confirm that the committed bundle is current:

```sh
node tests/basic.mjs
```

The browser test opens a real Hermes web interface, checks the theme and looks for controls that have no action. Use a **throwaway Hermes home**, never your everyday one.

```sh
npm install
npx -p playwright playwright install chromium
export HERMES_TEST_HOME=/tmp/hermes-theme-test
mkdir -p "$HERMES_TEST_HOME/desktop-plugins/hermes-limewire-shell"
cp desktop/plugin.js "$HERMES_TEST_HOME/desktop-plugins/hermes-limewire-shell/plugin.js"
npm run test:e2e
# Also verify that the audit detects an injected control with no action
node tests/audit-controls.mjs --self-test
```

| Variable | Purpose |
| --- | --- |
| `HERMES_TEST_HOME` | Required throwaway Hermes home. The older `MI_HOME` and `HERMES_HOME_TEST` variables are also accepted. |
| `HERMES_BIN` | Hermes executable, if `hermes` is not on your PATH. |
| `HERMES_AGENT_DIR` | Optional working directory for Hermes, such as a Hermes Agent checkout. |
| `HERMES_TEST_PORT` | Optional webapp port. |
| `CHROMIUM_PATH` | Optional path to an existing Chrome or Chromium browser. |

You can also check the package with Hermes itself:

```sh
hermes plugins validate .
```

## Known limits

- This is a visual interface theme only. It does not connect to a peer-to-peer network or share or download files.
- Requires Hermes 1.1.2 or later. The full interface appears only in the redesigned Hermes Desktop shell, which is the default. The classic shell keeps the theme colors but does not show the extra interface.
- Hermes does not allow plugins to switch models directly, so switching to a specific model is not an assignable action.
- The theme styles parts of the Hermes interface directly, so future changes to Hermes Desktop may require a theme update.
- Keep only one installed copy of this plugin. If you installed an earlier copy by hand, remove it before installing from Git.
- Hermes' catalog validator may report desktop-surface findings for full-shell themes like this one. These relate to catalog admission; this plugin is distributed through Install from Git.

## Credits and licenses

- **Code:** Kyle Durepos, under the [MIT License](LICENSE). The plugin structure follows [Hermes XP](https://github.com/Adolanium/hermes-winxp-theme) by Adolanium.
- **Art:** Primarily the **Hermes Desktop • Retro art kit** by Kyle Durepos, with supplementary artwork made for this collection. See the [artwork notice](licenses/ARTWORK.md).
- **Sounds:** Original sounds synthesized for this collection; no recordings were taken from the original software. See the [sound notice](licenses/SOUNDS.md).

### Fonts

This theme bundles no fonts. It uses fonts installed on your system, falling back to generic fonts.

The MIT License covers the code, original documentation and original synthesized sounds. **Artwork and fonts remain under their own terms.** See [LICENSE](LICENSE) and [CHANGELOG.md](CHANGELOG.md).

This is an unofficial fan homage. It is not affiliated with, endorsed by or sponsored by the owners of **LimeWire** or any other referenced trademark. All product names and trademarks belong to their respective owners.

Other themes in this collection: [mIRC](https://github.com/mojomast/hermes-mirc-theme) · [Kazaa](https://github.com/mojomast/hermes-kazaa-theme) · [MySpace](https://github.com/mojomast/hermes-myspace-theme) · [Microsoft Bob](https://github.com/mojomast/hermes-bob-theme) · [Apple II](https://github.com/mojomast/hermes-apple2-theme) · [Commodore 64](https://github.com/mojomast/hermes-c64-theme).
