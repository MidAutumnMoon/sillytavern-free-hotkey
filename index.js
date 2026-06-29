// Free Hotkeys — stops the listed keys from triggering SillyTavern's global
// hotkeys while typing in an input. The cursor still moves; only the hotkey
// is suppressed.
//
// How it works: ST registers `$(document).on('keydown', processHotkeys)`
// (RossAscends-mods.js) in the BUBBLE phase. We attach a `keydown` listener at
// `document` in the CAPTURE phase, which runs first. When the focused element is
// editable and the key is in BLOCKED_KEYS, we stopPropagation() so ST's handler
// never sees it. We do NOT preventDefault(), so the cursor still moves.

// Keys to free from ST hotkeys. Edit this list to add/remove keys.
// Names are KeyboardEvent.key values (e.g. 'ArrowUp', 'ArrowDown').
const BLOCKED_KEYS = ['ArrowUp'];

function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    if (tag === 'TEXTAREA') return true;
    if (tag === 'INPUT') {
        const t = (el.type || '').toLowerCase();
        return ['text', 'password', 'search', 'email', 'number', 'tel', 'url', ''].includes(t);
    }
    return Boolean(el.isContentEditable);
}

export function init() {
    document.addEventListener('keydown', (e) => {
        if (BLOCKED_KEYS.includes(e.key) && isEditable(e.target)) {
            e.stopPropagation();
        }
    }, true); // capture phase: runs before ST's bubble-phase listener
    console.log('[free-hotkeys] active, blocking while typing:', BLOCKED_KEYS);
}
