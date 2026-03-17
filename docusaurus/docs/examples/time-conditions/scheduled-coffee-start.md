---
sidebar_position: 1
id: scheduled-coffee-start
title: Scheduled coffee start
sidebar_label: Scheduled coffee start
---

```js
var device = deviceFactory.getDevice("x"); // Coffee

function when() {
  return sceneUtils.checkSchedule("10:00", 6, 7);
}

function doBlock() {
  device.on = true;
  sceneUtils.sendPhoneStandardNotification("Coffee machine is ON");
  device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
}
```

This Script automatically **turns ON** the coffee machine at a scheduled time and sends a phone notification when it starts. After powering ON, the script also schedules the output to **turn OFF** after 90 seconds, ensuring the coffee machine does not stay ON longer than intended.

#### Device

- This variable references the **Coffee machine device** obtained through.

```js
var device = deviceFactory.getDevice("x");
```

- It provides access to the device's main power (ON) and its output (o1On), allowing the script to control the machine and schedule delayed actions.

#### Condition evaluation

```js
function when() {
  return sceneUtils.checkSchedule("10:00", 6, 7);
}
```

- Defines the condition under which the scene should run.
- Uses `sceneUtils.checkSchedule("10:00", 6, 7)` to trigger the scene at 10:00 AM on Saturday (6) and Sunday (7).
- When the schedule matches, the scene proceeds to execute `doBlock()`.

#### Actions

```js
function doBlock() {
  device.on = true;
  sceneUtils.sendPhoneStandardNotification("Coffee machine is ON");
  device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
}
```

- Turns the coffee machine ON by setting `device.on = true`.
- Sends an immediate phone notification - "Coffee machine is ON".
- Schedules the machine to turn OFF after 90 seconds using.

```js
device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
```
