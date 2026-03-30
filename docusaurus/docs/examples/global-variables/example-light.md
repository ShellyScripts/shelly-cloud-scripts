---
sidebar_position: 6
id: example-light
title: Turn on RGB light
sidebar_label: RBG light
---

```js title="example-light.script.js" file=../.../../scripts/example-light.script.js

```

---

This script ensures that a color light (RGB light) **turns ON** only the first time the main light device is **switched ON**. It uses a global counter to detect the first activation and prevents repeated triggering on subsequent ON events.

### 1. Initialization

```js
Shelly.setTriggerOnce(device, "on");
global.counter = 1;
```

- Registers a one‑time trigger for the device’s **on** event. The script will run the next time the light is turned on.
- Initializes **global.counter** to 1, indicating that the first trigger should activate the color light.

### 2. Condition evaluation and execution

```js
if (global.counter == 1) {
  rgbLight.on = true;
}
global.counter = 2;
```

- When the trigger fires, the script checks whether this is the first activation by evaluating **global.counter**.
- If **global.counter** equals 1, the script turns on the RGB light.
- After that, the script sets **global.counter** to 2 so the RGB light won’t turn on again next time.
