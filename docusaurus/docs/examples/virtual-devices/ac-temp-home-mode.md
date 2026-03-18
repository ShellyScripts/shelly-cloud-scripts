---
sidebar_position: 1
---

# Automatically control AC

<!-- prettier-ignore-start -->

```js
// Automatically controls AC based on room temperature when Home/Away mode is active.

// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Light
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature
var homeaway = deviceFactory.getDevice("z_200"); // homeAway - virtual variable

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  homeaway.setTriggerOnAnyChange("on");
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return
    !homeaway.on ||
    (homeaway.on &&
      (tempSensor.temperature < params.minTemp ||
        tempSensor.temperature > params.maxTemp));
}

function doBlock() {
  if (!homeaway.on) {
    ac.off = true;
    return;
  }
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

<!-- prettier-ignore-end -->

---

## What this script does

This script automates the control of an air conditioner (AC) based on two factors:

- The current room temperature, measured by a temperature sensor.
- The Home/Away virtual variable, which acts as a mode switch.

The AC will operate only when Home/Away is **ON**. If Home/Away is OFF, the AC is forced **OFF** regardless of temperature.

When Home/Away is **ON**, the script keeps the room temperature within a defined range:

- If the temperature drops below minTemp, the AC turns **ON**.
- If the temperature rises above maxTemp, the AC turns **OFF**.

This creates a simple thermostat behavior that is active only when the user is at home.

**init()**

- Sets 24/7 active time.
- Triggers on _homeaway.on_ changes.
- Re-triggers when temperature crosses min/max.

**when()**

Allows execution either when Away (to turn AC off) or when Home and temp is outside the band.

**doBlock()**

Applies the correct command (Away -> off, Home -> temp-based on/off).

---

## How the script works

#### 1. Parameters

```javascript
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

These define the allowed temperature range. The AC should maintain the room between 22°C and 25°C.

#### 2. Device references

```javascript
var ac = deviceFactory.getDevice("x");
var tempSensor = deviceFactory.getDevice("y");
var homeaway = deviceFactory.getDevice("z_200"); // virtual device
```

- **ac** - The device being controlled (AC).
- **tempSensor** - The temperature sensor providing readings.
- **homeaway** - A virtual boolean variable representing Home/Away mode.

#### 3. **init()** - setting triggers and active time

```javascript
sceneUtils.setActiveTime({
  start: "00:00",
  duration: "1439",
  days: [1, 2, 3, 4, 5, 6, 7],
});
```

The script runs 24/7.

```javascript
homeaway.setTriggerOnAnyChange("on");
```

The script reacts immediately when Home/Away changes.

```javascript
tempSensor.setRepeatedTrigger("temperature < minTemp");
tempSensor.setRepeatedTrigger("temperature > maxTemp");
```

The script also triggers whenever the temperature goes outside the allowed range.

#### 4. **when()** - deciding whether the Script should run

<!-- prettier-ignore-start -->

```javascript
return 
  !homeaway.on ||
  (homeaway.on &&
    (tempSensor.temperature < params.minTemp ||
      tempSensor.temperature > params.maxTemp));
```

<!-- prettier-ignore-end -->

The script runs in two situations:

- Home/Away is **OFF** -> AC must be turned off.
- Home/Away is **ON** AND temperature is outside the allowed range -> AC must adjust.

If Home/Away is **ON** and the temperature is within the range, the script does nothing.

#### 5. **doBlock()** - executing the action

```javascript
if (!homeaway.on) {
  ac.off = true;
  return;
}
```

If Home/Away is **OFF** -> AC is forced OFF.

```javascript
if (tempSensor.temperature < params.minTemp) {
  ac.on = true;
} else if (tempSensor.temperature > params.maxTemp) {
  ac.on = false;
}
```

If Home/Away is **ON**:

- Too cold -> AC turns ON.
- Too warm -> AC turns OFF.
