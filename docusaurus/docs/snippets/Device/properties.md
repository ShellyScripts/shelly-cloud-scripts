---
sidebar_position: 2
---

# Device properties

Device properties are the fields/values a Shelly device exposes - they describe its current state and measurements.

| **Device**     | **Common properties**                                                                                                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `emeter`       | aPower, aVoltage, bPower, bVoltage, cPower, cVoltage, powerConsumption, voltage                                                                                                                                                                                                                                                    |
| `inputsReader` | o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, o2PressedLong, o2PressedOnce, o2PressedTwice, o2PressedThreeTimes, o3PressedLong, o3PressedOnce, o3PressedTwice o3PressedThreeTimes, o4PressedLong, o4PressedOnce, o4PressedTwice o4PressedThreeTimes, pressedOnce, pressedTwice, pressedThreeTimes, pressedLong |
| `light`        | brightness, off, on, color, temperature                                                                                                                                                                                                                                                                                            |
| `relay`        | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, o1PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes                                                                                            |
| `relayRoller`  | direction, position, openRoller, closeRoller, stopRoller, setPositionRoller                                                                                                                                                                                                                                                        |
| `sensor`       | battery, illuminance, motion, noMotion, temperature, humidity                                                                                                                                                                                                                                                                      |
| `doorSensor`   | battery, open, closed, tilt                                                                                                                                                                                                                                                                                                        |

---

## Working with Device Properties in Scripts

Objects representing devices in a script expose the same properties as the physical devices themselves. These properties can be read at any time to check the current state of the device, and many of them can also be modified directly from the script.
When a script changes a writable property, a command will be sent to the device after the script finishes execution, updating the actual device state accordingly.
Device properties are also used in triggers. They can be referenced directly (e.g., light.on) or as part of comparison expressions (e.g., temperature < 25). This allows scenes to react to real‑time device states and measurements.

:::note
Property changes take effect only after the script completes, when the command is sent to the device.
:::

---

## Examples

```js
function init() {
  colorLight.setTriggerOnAnyChange("brightness == 50");
  airConditioner.setTriggerOnce("on");
  powerMeter.setTriggerWithHoldOff("aPower > 30", 2);
  livingroomTemperature.setRepeatedTrigger("temperature < 25");
}
```

<!-- prettier-ignore-start -->

```js
function when() {
  return
    colorLight.brightness == 50 &&
    airConditioner.on &&
    livingroomTemperature.temperature < 25 &&
    motionSensor.setCondition("motion");
}
```

<!-- prettier-ignore-end -->

---

### Power meter

```js
function when() {
  return powerMeter.setCondition("aPower") && powerMeter.aPower == 100;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Coffee machine is ON. Current power: " + powerMeter.aPower + " W",
    delay: 0,
    unit: "seconds",
  });
}
```

This script monitors the device's power consumption and sends a phone notification when the measured power reaches exactly **100 W**. The **when()** function checks for the power threshold, and once it is met, the **doBlock()** function sends a notification indicating that the coffee machine is on and reports the current power usage.

---

### Button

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

Thе script listens for a single‑press event on a specific button. During initialization, it configures the script to trigger only once when the button is pressed. When that event occurs, the condition becomes **true**, and the script executes its action block: it turns the selected light **OFF** and logs the activity.

---

### Light

```js
var light = deviceFactory.getDevice("x"); // Light

function init() {
  light.setTriggerOnAnyChange("on");
}

function doBlock() {
  sceneUtils.logActivity();
}
```

This script reacts to any change in the light's **ON/OFF** state. During initialization, it configures a trigger that activates whenever the light's on property changes. Although the **doBlock()** function logs activity.

---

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

In this automation, the device continuously monitors the brightness level of a color light. A repeated trigger is configured to activate whenever the brightness drops below **30%**. When that condition becomes **true**, the script raises the brightness to **40** and logs the event. This ensures the light never stays too dim and automatically corrects itself whenever the threshold is crossed.

---

### Motion sensor

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function when() {
  return motionSensor.setCondition("battery") && motionSensor.battery == 20;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Low battery: Motion Sensor is at " + motionSensor.battery + "%",
    delay: 0,
    unit: "seconds",
  });
}
```

The automation keeps track of the motion sensor's battery level by monitoring its battery property. When the threshold of **20%** is met, the action block sends a phone notification informing the user that the sensor's battery is **low**, including the exact percentage. This provides a simple way to receive timely alerts before the device stops functioning.

---

<!-- prettier-ignore-start -->

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function when() {
  return motionSensor.setCondition("illuminance") && motionSensor.illuminance < 50;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Low light detected: " + motionSensor.illuminance + " lx",
    delay: 0,
    unit: "seconds",
  });
}
```

<!-- prettier-ignore-end -->

The script monitors the motion sensor's illuminance value and reacts whenever the light level drops below **50 lx**. Once the threshold is crossed, the action block sends a phone notification that reports the current light level, ensuring the user is alerted whenever the environment becomes too dark.

---

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function when() {
  return motionSensor.setCondition("motion");
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Motion detected",
    delay: 0,
    unit: "seconds",
  });
}
```

The logic monitors the motion sensor’s motion property and reacts the moment movement is detected. The condition is evaluated directly inside the **when()** function, which allows the script to trigger as soon as the sensor reports motion. Once the condition becomes true, the **doBlock()** function sends a phone notification informing the user that motion has been detected, providing immediate awareness of activity in the monitored area.

---

### Door sensor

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

This automation tracks the door sensor's open state and reacts whenever that value changes. During initialization, the script sets a trigger that fires on any update to the **open** property, allowing it to respond immediately when the door is **opened**. Once the condition becomes **true**, the action block sends a phone notification to alert the user that the door has been opened.

---

<!-- prettier-ignore-start -->

```js
var doorSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  doorSensor.setTriggerOnAnyChange("open");
}

function when() {
  return doorSensor.open == true || 
        (doorSensor.setCondition("tilt") && doorSensor.tilt != 60);
}

function doBlock() {
  if (doorSensor.open == true) {
    sceneUtils.sendPhoneStandardNotification({
      message: "Door opened!",
      delay: 0,
      unit: "seconds",
    });
  } else {
    sceneUtils.sendPhoneStandardNotification({
      message: "Tilt changed: current value is " + doorSensor.tilt,
      delay: 0,
      unit: "seconds",
    });
  }
}
```

<!-- prettier-ignore-end -->

The script monitors two independent states of the door sensor: whether the door is **opened** and whether the **tilt angle** deviates from its expected value. During initialization, it sets up a trigger that reacts to any change in the open property and also binds a condition to the tilt value. This allows the automation to respond instantly to both physical door openings and unusual tilt changes. When either condition becomes **true**, the script sends a phone notification - alerting the user that the door has been **opened** or that the tilt angle has **shifted**, depending on which event occurred. This creates a reliable dual‑purpose alert mechanism for door monitoring.

---

## Common properties

### Sensor

- **temperature** - Current temperature reading (read-only).
- **humidity** - Current humidity % (read-only).
- **illuminance** - Light level (read-only, if supported).
- **motion** - Motion detected (read-only, model-dependent).
- **door open** - Door motion detected (read-only, model-dependent).

### Light

- **on** - Light ON/OFF (read + write).
- **brightness** - Dim level 0-100 (read + write, dimmers only).
- **color** - Color / white temperature (read + write, bulbs only).

### Relay

- **on** - Relay ON/OFF (read + write).
- **power** - Watts (read-only, if power metering).

### Button

- **pressedLong** - Long press event.
- **pressedOnce** - Single press event.
- **pressedTwice** - Double press event.
- **pressedThreeTimes** - Triple press event.
- **off** - Button turned OFF / action ended.
- **on** - Button turned ON / action triggered.

### eMeter

- **power** - Instantaneous power (W) (read-only).
- **voltage** - Measured voltage (V) (read-only).

---

First, you select the **Snippets**. Then, condition. In the dialog you choose the device you want to use and one of its properties.

<img src="/img/device-properties/add-condition.png" alt="Add condition" width="600" />
