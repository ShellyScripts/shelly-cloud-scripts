---
sidebar_position: 5
id: air-condition
title: Air condition heating
sidebar_label: Air condition heating
---

<!-- prettier-ignore-start -->

```js title="air-condition.script.js" file=../../scripts/air-condition.script.js

```

<!-- prettier-ignore-end -->

---

This script controls an air conditioner based on temperature readings from a sensor. Two parameters define the allowed temperature range: **minTemp** and **maxTemp**.

The script activates from 10:00 for 500 minutes using `Shelly.setActiveTime()`, and the temperature sensor registers repeated triggers whenever the temperature goes below the minimum or above the maximum threshold.
Each time the script runs, it checks whether the current temperature is outside the defined range.

- If the temperature is below **minTemp**, the air conditioner is turned **on**.
- If the temperature is above **maxTemp**, the air conditioner is turned **off**.

This ensures that the AC automatically maintains the temperature within the user‑defined limits.
