---
sidebar_position: 2
id: motion‑triggered-lights-door-alert
title: Motion triggered lights and door alert
sidebar_label: Motion triggered lights and door alert
---

<!-- prettier-ignore-start -->

```js title="motion‑triggered-lights-door-alert.script.js" file=../../scripts/motion‑triggered-lights-door-alert.script.js

```

<!-- prettier-ignore-end -->

This script automates several home actions based on motion, temperature, and door events. It controls lights, AC, and appliances depending on sensor states.

- **Motion and light control** - Turns the lights ON when motion is detected and OFF when motion stops.
- **Temperature trigger** - When the temperature rises above 27°C, the AC turns ON.
- **Door Hold‑Off Action** - If the door stays open for 30 seconds, it sends a phone alert and turns the lights ON.
- **Main Door Close Action** - When the main door closes, it turns OFF the lights, AC, and coffee machine.
- **Initialization** - Sets up triggers for motion, temperature, door open, and main door close.
- **Handlers** - Each trigger uses an inline function to perform the required action.
- **Actions** - The script updates device states directly (lights, AC, coffee machine) based on sensor events.
