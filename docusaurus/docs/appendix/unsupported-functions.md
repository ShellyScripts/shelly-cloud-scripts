---
sidebar_position: 9
id: unsupported-functions
title: Unsupported functions and recommended alternatives
sidebar_label: Unsupported functions
---

Some JavaScript functions are not supported in Shelly Scripts. If any of these unsupported functions are used, the script will fail to save. Below are the unsupported features and the correct Shelly‑compatible alternatives.

### 1. `setTimeout` - Not supported

Use `setTriggerWithHoldOff` instead.

**Not supported**

```js
var light = Shelly.getDevice("abc123");

Shelly.setTriggerOnAnyChange(light, "input", function () {
  setTimeout(function () {
    light.on = true;
  }, 5000);
});
```

**Supported**

```js
var light = Shelly.getDevice("abc123");

Shelly.setTriggerWithHoldOff(light, "input", 5, function () {
  light.on = true;
});
```

### 2. `setInterval` - Not supported

Use `checkSchedule` inside an if().

**Not supported**

```js
var light = Shelly.getDevice("abc123");

setInterval(() => {
  light.toggle();
}, 60000);
```

**Supported**

```js
var light = Shelly.getDevice("abc123");

if (Shelly.checkSchedule("08:00")) {
  light.toggle();
}
```

### 3. `clearTimeout` / `clearInterval` - Not supported

Use `setTriggerOnce` for one‑time actions.

**Not supported**

```js
var light = Shelly.getDevice("abc123");

var t = setTimeout(() => {
  light.on = true;
}, 3000);

clearTimeout(t);
```

**Supported**

```js
var light = Shelly.getDevice("abc123");
var motion = Shelly.getDevice("def456");

Shelly.setTriggerOnce(motion, "motion", function () {
  light.on = true;
});
```

### 4. `Promise` / `new Promise` - Not supported

Shelly commands are always synchronous, so promises are unnecessary.

**Not supported**

```js
var light = Shelly.getDevice("abc123");

new Promise((resolve) => {
  light.on = true;
  resolve();
});
```

**Supported**

```js
var light = Shelly.getDevice("abc123");
var motion = Shelly.getDevice("def456");

Shelly.setTriggerOnAnyChange(motion, "motion", function () {
  light.on = true;
});
```

### 5. `async` / `await` - Not supported

Use synchronous logic with `checkActiveTime` or other built‑in helpers.

**Not supported**

```js
var motion = Shelly.getDevice("abc123");
var light = Shelly.getDevice("def456");

async function toggleLightOnMotion() {
  await light.on = true;
  await light.delay(2);
  light.off = true;
}

Shelly.setTriggerOnAnyChange(motion, "motion", toggleLightOnMotion);
```

**Supported**

```js
var motion = Shelly.getDevice("abc123");
var light = Shelly.getDevice("def456");

function turnOnLightOnMotion() {
  if (Shelly.checkActiveTime({ start: "08:00", duration: 60 })) {
    light.on = true;
  }
}

Shelly.setTriggerOnAnyChange(motion, "motion", turnOnLightOnMotion);
```
