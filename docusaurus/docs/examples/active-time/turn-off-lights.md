---
sidebar_position: 2
id: turn-off-lights
title: Turn off lights and AC when the door is closed
sidebar_label: Lights & AC off when door closes
---

Turns off house lights and AC automatically when the main door is closed.

```js title="turn-off-lights.script.js" file=./scripts/turn-off-lights.script.js

```

---

A trigger is set when the door is closed. This turns OFF the house lights and the ac. The script is active from 00:00 to 23:59, Monday-Sunday

- `init()`:
  - **setTriggerOnce("closed")** - Runs the automation once each time the door reports “closed”.
  - **setActiveTime** - Enables it 00:00-23:59 (1439 minutes), Monday-Sunday.
- `when()` - only proceeds if either lights or ac are currently ON (avoids pointless actions).
- `doBlock()` - forces both devices to OFF.
