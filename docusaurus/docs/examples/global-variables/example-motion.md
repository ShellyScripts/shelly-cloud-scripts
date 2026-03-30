---
sidebar_position: 7
id: example-motion
title: Motion in darkness with timer
sidebar_label: Motion in darkness
---

```js title="example-motion.script.js" file=../.../../scripts/example-motion.script.js

```

---

When the motion sensor detects movement and the measured illuminance is below 5 lux, the script issues a command to turn the **Coffee device** ON.

The command is executed with:

- A 1‑second delay before activation.
- A 2‑minute timeout, after which the device automatically turns OFF unless re‑triggered.

A global variable called - **timer**, defines the timeout duration, allowing easy adjustment.

### 1. Initialization

The initialization prepares the automation logic:

- The motion sensor is configured to fire its trigger once whenever motion is detected.
- A global variable is set to 2, representing the timeout duration in minutes.

```js
Shelly.setTriggerOnce(motionSensor, "motion");
global.timer = 2; // global variable
```

This ensures consistent behavior and centralizes the timeout configuration.

### 2. Condition evaluation

The **condition** variable determines whether the action should run.
It returns true only when both conditions are satisfied:

```js
var condition = motionSensor.motion && motionSensor.illuminance < 5.0;
```

- `motionSensor.motion` -> motion is currently detected.
- `motionSensor.illuminance < 5.0` -> the environment is very dark.

This prevents unnecessary activation during daylight or bright conditions.

### 3. Action execution

If the conditions evaluate to true, the script sends an ON command to the **Coffee device** with the following parameters:

```js
device.on = {
  value: true,
  delay: "1s",
  timeout: "2m",
};
```

This helps the device turn on smoothly and prevents it from staying on longer than needed.
