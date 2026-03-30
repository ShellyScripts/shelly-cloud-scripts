---
sidebar_position: 3
id: motion-detected
title: Turn the light on when motion is detected
sidebar_label: Motion‑activated light
---

Automatically turns the light on when motion is detected in low light conditions and turns it off when no motion is detected.

<!-- prettier-ignore-start -->

```js title="motion-detected.script.js" file=../.../../scripts/motion-detected.script.js

```

<!-- prettier-ignore-end -->

---

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 -> turns the light ON. When the sensor reports noMotion -> turns the light OFF.

- **params.illuminanceValue** - Sets the darkness threshold (50).
- **Initialization**:
  - **setTriggerOnAnyChange("motion")** - Reacts to motion state changes.
  - **setRepeatedTrigger("illuminance < 50")** - Keeps triggering while it is dark.
  - **setActiveTime** - Limits execution to 18:00-06:00 daily.
- **if() block** - Checks the result from:
  - motion == true AND illuminance < 50.
- **Actions** - Turns ON if currently off; otherwise, if noMotion, turns OFF.
