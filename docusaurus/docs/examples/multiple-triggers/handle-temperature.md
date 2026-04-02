---
sidebar_position: 1
id: handle-temperature
title: Handle temperature
sidebar_label: Handle temperature
---

<!-- prettier-ignore-start -->

```js title="handle-temperature.script.js" file=../../scripts/handle-temperature.script.js

```

<!-- prettier-ignore-end -->

This script performs simple automations based on temperature and motion. It turns on the air conditioner when the temperature rises above a defined threshold and switches on the lights when motion is detected.

- **Temperature Trigger** - When the temperature exceeds 27°C, the AC turns ON using a named handler.
- **Motion Trigger** - When motion is detected, the lights turn ON through an inline anonymous function.
- **Initialization** - Sets up a repeated temperature trigger and a motion‑based trigger.
- **Handlers** - Uses a named function for temperature logic and an anonymous function for motion.
- **Action** - Updates device states directly (AC and lights) based on sensor events.
