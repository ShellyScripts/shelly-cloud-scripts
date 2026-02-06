---
sidebar_position: 4
---

### Common errors in the scripts

- **Syntax/Parse errors** - missing brackets, commas, quotes -> script won’t start.
- **Runtime errors** - code starts, then crashes (calling a function on undefined).
- **Device/ID errors** - wrong device ID in deviceFactory.getDevice(...) -> device object missing.
- **Logic errors** - script runs but behaves wrong (thresholds, comparisons, OR/AND).
- **Timer/event issues** - too frequent triggers, loops, duplicated handlers.

When an error occurs, the UI displays a pop-up window with the error.

![Script page error window](Images/script-page-error-window.png)

#### How to prevent script errors

- **Validate IDs** - double-check each getDevice() ID exists and is online.
- **Guard against undefined** - before using properties, check the object/value exists.
- **Keep logic simple** - add clear min/max thresholds and avoid rapid toggling (use delays).
- **Do not use too many events** - use reasonable intervals; avoid infinite loops in triggers.
- **Test step-by-step** - start with logs, then add features gradually.
