---
sidebar_position: 2
---

# Device properties

Device properties are the fields/values a Shelly device exposes — they describe its current state and measurements.

| **Device**     | **Common properties**                                                                                                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `emeter`       | aPower, aVoltage, bPower, bVoltage, cPower, cVoltage, powerConsumption, voltage                                                                                                                                                                                                                                                    |
| `inputsReader` | o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, o2PressedLong, o2PressedOnce, o2PressedTwice, o2PressedThreeTimes, o3PressedLong, o3PressedOnce, o3PressedTwice o3PressedThreeTimes, o4PressedLong, o4PressedOnce, o4PressedTwice o4PressedThreeTimes, pressedOnce, pressedTwice, pressedThreeTimes, pressedLong |
| `light`        | brightness, off, on, color, temperature                                                                                                                                                                                                                                                                                            |
| `relay`        | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, o1PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes                                                                                            |
| `relayRoller`  | direction, position                                                                                                                                                                                                                                                                                                                |
| `sensor`       | battery, illuminance, motion, noMotion, temperature, humidity                                                                                                                                                                                                                                                                      |
| `doorSensor`   | battery, open, closed, tilt                                                                                                                                                                                                                                                                                                        |

First, you select the **Snippets**. Then, condition. In the dialog you choose the device you want to use and one of its properties.

<img src="/img/device-properties/add-condition.png" alt="Add condition" width="600" />

```js
function init() {
  motionSensor.setCondition("motion");
  colorLight.setTriggerOnAnyChange("brightness == 50");
  airConditioner.setTriggerOnce("on");
  powerMeter.setTriggerWithHoldOff("aPower > 30", 2);
  livingroomTemperature.setRepeatedTrigger("temperature < 25");
}
```

```js
function when() {
  return (
    colorLight.brightness == 50 &&
    airConditioner.on &&
    livingroomTemperature.temperature < 25
  );
}
```

**Power meter**

```js
function init() {
  powerMeter.setCondition("aPower");
}

function when() {
  return powerMeter.aPower == 100;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Coffee machine is ON. Current power: " + powerMeter.aPower + " W",
    delay: 0,
    unit: "seconds",
  });
}
```

**Button**

```js
var button = deviceFactory.getDevice("x"); // Button
var light = deviceFactory.getDevice("y"); // Light

function init() {
  button.setTriggerOnce("o1PressedOnce");
}

function when() {
  return button.o1PressedOnce;
}

function doBlock() {
  light.off = true;
  sceneUtils.logActivity();
}
```

**Light**

```js
var light = deviceFactory.getDevice("x"); // Light

function init() {
  light.setTriggerOnAnyChange("on");
}

function when() {
  return light.on;
}

function doBlock() {
  if (light.on) {
    sceneUtils.logActivity();
  } else {
    sceneUtils.logActivity();
  }
}
```

```js
var light = deviceFactory.getDevice("x"); // Light

function init() {
  colorLight.setRepeatedTrigger("brightness < 30");
}

function when() {
  return colorLight.brightness < 30;
}

function doBlock() {
  colorLight.brightness = 40;
  sceneUtils.logActivity();
}
```

**Motion sensor**

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setCondition("battery");
}

function when() {
  return motionSensor.battery == 20;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Low battery: Motion Sensor is at " + motionSensor.battery + "%",
    delay: 0,
    unit: "seconds",
  });
}
```

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setCondition("illuminance");
}

function when() {
  return motionSensor.illuminance < 50;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Low light detected: " + motionSensor.illuminance + " lx",
    delay: 0,
    unit: "seconds",
  });
}
```

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setCondition("motion");
}

function when() {
  return motionSensor.motion;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Motion detected",
    delay: 0,
    unit: "seconds",
  });
}
```

**Door sensor**

```js
var doorSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  doorSensor.setTriggerOnAnyChange("open");
}

function when() {
  return doorSensor.open == true;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Door opened!",
    delay: 0,
    unit: "seconds",
  });
}
```

```js
function init() {
  doorSensor.setCondition("tilt");
}

function when() {
  return doorSensor.tilt != 60;
}
```

## Common properties

### Sensor

- **temperature** – current temperature reading (read-only).
- **humidity** – current humidity % (read-only).
- **illuminance** – light level (read-only, if supported).
- **motion** – motion detected / door open (read-only, model-dependent).

### Light

- **on** – light ON/OFF (read + write).
- **brightness** – dim level 0–100 (read + write, dimmers only).
- **color** – color / white temperature (read + write, bulbs only).

### Relay

- **on** – relay ON/OFF (read + write).
- **power** – watts (read-only, if power metering).

### Button

- **pressedLong** - long press event.
- **pressedOnce** - single press event.
- **pressedTwice** - double press event.
- **pressedThreeTimes** - triple press event.
- **off** - button turned OFF / action ended.
- **on** - button turned ON / action triggered.

### eMeter

- **power** – instantaneous power (W) (read-only).
- **voltage** – measured voltage (V) (read-only).
