---
sidebar_position: 6
id: turn-off-devices-on-specific-day
title: Turn off devices on a specific day
sidebar_label: Specific day
---

Turns off two devices - tv and a computer. Then sends a phone notification.

```js title="turn-off-devices-on-specific-day.script.js" file=../../scripts/turn-off-devices-on-specific-day.script.js

```

## Initialization

`Shelly.getDevice()` - Creates references to the TV and the computer.

The script relies entirely on a fixed date‑and‑time check.

## Condition evaluation

When the current date and time match **2026‑02‑13 22:30**, the script performs the following actions:

- **TV** - Turned OFF;
- **Computer** - Turned OFF;

After that, a standard phone notification is sent. This creates a simple one‑time scheduled shutdown for both devices at the specified moment.
