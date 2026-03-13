---
sidebar_position: 1
---

# Device Actions

Device Actions are automation rules that execute one or more operations when a specific event or condition occurs on a device. They allow you to build flexible automation logic by combining triggers, conditions, and actions.
Device actions can control individual devices, groups, scenes, alarms, or notifications. Each action type has its own behavior and parameters.

---

**Actions have several condition types**

| **Action type**    | **Contains**                                                                                                         |
| ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| **_Device_**       | You choose a device and actions to apply to it (on, off)                                                             |
| **_Scene_**        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger                                 |
| **_Group_**        | You use a group (multiple same-type devices combined) so one command is applied to all devices in that group at once |
| **_Alarm_**        | You set an alarm when a trigger fires (i.e., when an armed zone detects an event like motion or door/window opened)  |
| **_Notification_** | Could be activity log or alexa notification                                                                          |

---

## Examples

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor
var colorLight = deviceFactory.getDevice("y"); // Color Light

function when() {
  return sceneUtils.checkSchedule("19:30", 1, 2, 3, 4, 5, 6, 7);
}

function doBlock() {
  colorLight.on = true;
}
```

The `when()` function checks whether the current time matches the configured schedule - **19:30** on any day of the week. When the schedule condition is met, the `doBlock()` function runs and turns on the color light.

---

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var coffee = deviceFactory.getDevice("y"); // Coffee

function init() {
  dwSensor.setTriggerOnce("open");
}

function doBlock() {
  coffee.o1On = {
    value: true,
    timeout: { wait: 30, unit: "seconds" },
    delay: { wait: 3, unit: "seconds" },
  };
}
```

This script assigns the devices to variables at the beginning and then uses them inside the functions. When the door sensor detects an **open** event, the `doBlock()` function is triggered, turning on the coffee machine.

- `coffee.o1On = { … }` sets the ON state as a structured object (not an immediate boolean):
  - `value: true` -> Target state is ON.
  - `timeout: 30 seconds` -> The time before the device returns to its previous state.
  - `delay: 3 seconds` -> Wait 3s before executing.

---

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor
var coffee = deviceFactory.getDevice("y"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}

function doBlock() {
  coffee.o1On = {
    value: true,
    timeout: { wait: 2, unit: "minutes" },
    delay: { wait: 1, unit: "seconds" },
  };
}
```

This script initializes the devices and sets a one‑time trigger that activates when motion is detected. The `when()` function adds an additional condition, requiring both motion to be present and the illuminance to be below 5.0. When these requirements are met, the `doBlock()` function turns on the coffee device with a 1‑second delay and automatically switches it off after 2 minutes.

---

:::info
**delay** and **timeout** serve different purposes. The delay is handled in the cloud and waits before the action is sent to the device. In contrast, the timeout runs directly on the device itself. Once triggered, the device executes the timeout action independently and only needs power to complete it.
:::

:::tip
**Only relay devices support timeout.**

Lights, sensors, and other device types ignore this field.
:::

---

<img src="/img/actions/script-add-device-action.png" alt="Script page add device action" width="600" />
