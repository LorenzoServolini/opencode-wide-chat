# opencode-wide-chat

Simple OpenCode Desktop plugin that expands the chat to the full window width, beyond the 1000px of the built-in **Wide** setting.

> [!WARNING]
> Works with OpenCode Desktop up to 2.5.1. OpenCode 2.6.0 rewrote Desktop and replaced its plugin system, which broke every existing Desktop plugin, not just this one. Plugins have to be rewritten for the new system, but it offers no way to change the chat width, so this one can't be ported yet. OpenCode has no workaround for now. The plugin will come back as soon as OpenCode adds a way to do it.

![Before: with the built-in Wide setting the chat stops at 1000px. After: with opencode-wide-chat it uses the full window width.](https://raw.githubusercontent.com/LorenzoServolini/opencode-wide-chat/main/docs/before-after.png)

Useful on large screens: when the chat area is narrower than about 1000px, **Wide** already fills it and the plugin changes nothing.

## Install

```sh
opencode plugin add opencode-wide-chat
```

Or add it to your `opencode.json` yourself:

```json
{
  "plugins": ["opencode-wide-chat"]
}
```

Then open **Settings → Preferences → Timeline** and set **Timeline width** to **Wide**.

## How it works

The plugin changes only the **Wide** option: the chat uses all the available width, with a small margin on each side. **Focused** and **Comfortable** keep their usual width, so you can switch between a narrow and a full-width chat from the same setting.

## Limit the width

Optional. On very wide screens you can cap the chat width.

In the app: **Settings → Wide Chat → Maximum chat width**, in pixels. Leave it empty for no limit.

Or in your global `opencode.json` (run `opencode debug paths` to find the config folder), replace `"opencode-wide-chat"` with:

```json
{ "package": "opencode-wide-chat", "options": { "maxWidth": 1600 } }
```

Values below 1000 have no effect. If both are set, the value in Settings wins.

## Compatibility

Tested with OpenCode Desktop 2.2.7 to 2.5.1. Not working on 2.6.0 and later (see the note at the top). The web app is not affected, because it does not load GUI plugins.

The plugin relies on the experimental GUI plugin API and on an internal CSS variable, so a future OpenCode release may stop it from working.

## Uninstall

```sh
opencode plugin remove opencode-wide-chat
```

## License

[MIT](LICENSE)

## Links

- [npm](https://www.npmjs.com/package/opencode-wide-chat)
- [Article on dev.to](https://dev.to/lorenzoservolini/how-to-make-opencode-desktop-chat-use-your-full-screen-width-g1l)
