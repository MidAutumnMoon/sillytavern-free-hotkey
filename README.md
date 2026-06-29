# Free Hotkeys

A SillyTavern UI extension that stops specific keys from triggering SillyTavern's
global hotkeys **while you're typing in an input**. The cursor still moves
normally — only the hotkey is suppressed.

Replaces a Tampermonkey userscript with a native ST extension that loads through
ST's own extension lifecycle (no separate script manager needed).

## Why

SillyTavern binds a global keydown handler at `document`
(`RossAscends-mods.js: $(document).on('keydown', processHotkeys)`). One branch
fires on a bare **ArrowUp** — when the chatbar is empty + focused + a message is
showing, it jumps into editing the last message. That's tedious when you just
wanted to move the cursor up.

## How it works

ST's listener sits at `document` in the **bubble** phase. This extension attaches
a `keydown` listener at `document` in the **capture** phase (the 3rd arg `true`),
which is guaranteed to run before any bubble listener at the same node. When the
target is an editable element and the key is in the blocklist, it calls
`stopPropagation()` so ST's handler never fires. It deliberately does **not**
call `preventDefault()`, so the cursor still moves.

## Install

This folder lives at:
`<SillyTavern>/public/scripts/extensions/third-party/free-hotkeys/`

Reload SillyTavern. The extension auto-activates. On boot you'll see in the
console:

```
[free-hotkeys] active, blocking while typing: ["ArrowUp"]
```

## Usage

Edit `BLOCKED_KEYS` at the top of `index.js` to add/remove keys, then reload.
Keys are standard `KeyboardEvent.key` names (e.g. `'ArrowUp'`, `'ArrowDown'`).
To find the right name for a key, type it with the dev console open after
running:

```js
document.addEventListener('keydown', e => console.log(e.key));
```

## What counts as "an input"?

The shield only fires when the focused element is editable, so non-editing uses
of the key (e.g. scroll navigation) are unaffected. Editable = `<textarea>`,
textual `<input>` types (`text`, `search`, `number`, …), and `contenteditable`
elements.

## Files

- `index.js` — the capture-phase shield.
- `manifest.json` — ST extension manifest (`loading_order: 100` so it loads
  after `RossAscends-mods.js`).
