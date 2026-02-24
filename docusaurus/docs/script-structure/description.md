---
sidebar_position: 2
id: description
title: Detailed description of scene triggering
sidebar_label: Scene triggering
---

Scenes are _event-driven_ - they execute when a trigger event happens, typically a state change (e.g., motion -> detected, door -> open/closed, relay -> on/off, temperature crosses a threshold).

## How to prevent repetitions?

- The script does not loop and run the Scene constantly just because the condition remains true.
- If your conditions are true but nothing changes (no new event), the Scene will not trigger again.

### Example

You have a trigger for a motion detection. The trigger detects a motion and the Scene is executed. While the motion stays detected it will not re-trigger repeatedly unless motion changes again.

> 💡 If you want a Scene to run continuously, use a repeated trigger style automation.

### Common errors in the scripts

- **Syntax/Parse errors** - missing brackets, commas, quotes -> script won’t start.
- **Runtime errors** - code starts, then crashes (calling a function on undefined).
- **Device/ID errors** - wrong device ID in deviceFactory.getDevice(...) -> device object missing.
- **Logic errors** - script runs but behaves wrong (thresholds, comparisons, OR/AND).
- **Timer/event issues** - too frequent triggers, loops, duplicated handlers.

When an error occurs, the UI displays a pop-up window with the error.

<img src="/img/script-structure/script-page-error-window.png" alt="Script page error window"/>

<!-- ![Script page error window](images/script-page-error-window.png) -->

### How to prevent script errors

- **Validate IDs** - double-check each getDevice() ID exists and is online.
- **Guard against undefined** - before using properties, check the object/value exists.
- **Keep logic simple** - add clear min/max thresholds and avoid rapid toggling (use delays).
- **Do not use too many events** - use reasonable intervals; avoid infinite loops in triggers.
- **Test step-by-step** - start with logs, then add features gradually.
