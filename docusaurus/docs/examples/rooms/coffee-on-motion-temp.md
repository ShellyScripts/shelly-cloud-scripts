---
sidebar_position: 1
id: coffee-on-motion-temp
title: Coffee on motion & temp
sidebar_label: Coffee on motion & temp
---

```js title="coffee-on-motion-temp.script.js" file=../.../../scripts/coffee-on-motion-temp.script.js

```

<!-- prettier-ignore-end -->

When motion is detected, and it is very dark (illuminance < 5), and the living room temperature is exactly 25°C, it turns the Coffee device ON after 1 second. It also sets a timeout of 2 minutes for that delayed command (if it can’t be applied in time, it is dropped).

- **Initialization** - Sets one-time triggers for motion and for “temperature == 25”.
- **condition** - Requires all 3 conditions to be true at once.
- **if() block** - Uses device.off = false (so effectively ON) with delay/timeout.
