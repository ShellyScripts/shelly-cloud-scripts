---
title: Devices
sidebar_position: 1
---

A device is a physical Shelly product that connects to your network and can be monitored and controlled through the editor. They provide controls (on/off, brightness, open/close), states (current status), and measurements (power, energy, temperature, humidity, etc., depending on the device model).

---

## Device as a Variable

Each Shelly device should be represented by a variable. Declare it at the beginning or use the device interface to set it up:

- **Room** - where the device is located. This helps organize devices and ensures the correct device list is shown.
- **Device** - you want to associate with the variable. Only devices available in the selected room will appear.

```js
var bedroomTemperature = deviceFactory.getDevice("x"); // Bedroom Temperature
```

The device is now linked to the variable and can be used in scripts.

:::important
All devices used in a Scene must have their **own variables** defined at the beginning of every Script. This makes the device easy to access and control in the Script, and ensures the automation can always use its current state.
:::

---

#### Example

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var device = deviceFactory.getDevice("y"); // Light
var rgbLight = deviceFactory.getDevice("z"); // Color Light

function init() {
  sceneUtils.setActiveTime({
    start: "17:00",
    duration: "600",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  dwSensor.setTriggerOnce("open");
}

function doBlock() {
  device.on = true;
  rgbLight.on = true;
}
```

In this script, each device is first declared as a variable (`dwSensor`, `device`, `rgbLight`) to represent a physical device in the system, where `deviceFactory.getDevice("id")` retrieves the device by its unique identifier (_x, y, z_).

Later, these variables are used to configure triggers and perform actions:

`dwSensor.setTriggerOnce("open")` - is used to define the event that starts the scene, and sets the door sensor to trigger once.

`device` and `rgbLight` are used to execute the scene’s actions:

- `device.on = true` - turns the standard light on.
- `rgbLight.on = true` - turns the color light on.

---

<img src="/img/script-editor/script-page-add-device.png" alt="Script page add nested scene" width="600" />

## Device's channels

The different Shelly devices could have multiple output and/or input channels.

- **o1**, **o2**, **o3**, and **o4** represent the output channels of a multi‑channel Shelly devices.
  Each channel corresponds to a separate relay or logical output that can be controlled independently.
- **i1**, **i2** - represent the input channels of Shelly devices.

These channels appear in scripts as properties of the device object, allowing you to read states, control outputs, and react to button events.
:::warning
Channels are specifically and different for relays and buttons.
:::

## Device's phases

Some of the energy‑monitoring Shelly devices support three‑phase electrical systems. The device exposes three separate measurement channels, typically labeled:

- **a** -> Phase A.
- **b** -> Phase B.
- **c** -> Phase C.

## Device common properties

Device objects in a script mirror the properties of the physical devices. These properties can be read at any time to check the current state, and many are writable directly from the script.

| **Device and script example**            | **Common properties**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**emeter**](#power-meter)               | `[a, b, c]Power` - instantaneous active power (W) per phase (_read-only_). <br/> `[a, b, c]Voltage` - measured voltage (V) per phase (_read-only_). <br/> _Where a, b, c are optional, and represent the [phase](#devices-phases)._ <br/>`powerConsumption` - returns power [consumption](#control-and-state-properties) state (_read-only_). <br/> `voltage` and `power` - for single-phase devices.                                                                                                                                                       |
| [**inputsReader** / **button**](#button) | `[oX]PressedLong` - triggered when the button is held down for a configured duration. <br/> `[oX]PressedOnce` - triggered when the button on channel X is pressed once quickly. <br/> `[oX]PressedTwice` - triggered when the button is double‑clicked.<br/> `[oX]PressedThreeTimes` - triggered on triple‑click. <br/> _Where oX is optional, and represents the [channel](#devices-channels)._ <br/> _X = 1, 2, 3 or 4_                                                                                                                                   |
| [**light**](#light)                      | `brightness` - dim level 0-100 (_read + write, dimmers only_). <br/> `on` and `off`- light ON/OFF (_read + write_). <br/> `color`and `temperature` - color / white temperature (_read + write, bulbs only_).                                                                                                                                                                                                                                                                                                                                                |
| [**relay**](#relay)                      | `aPower` <br/> `connected` , `i1Connected` and `i1NotConnected` - <br/> `o1Off` / `o1On` - relay ON/OFF (_read + write_). <br/> `[oX]PowerConsumption` <br/> `[oX]PressedLong` , `[oX]PressedOnce`, `[oX]PressedTwice ` and `[oX]PressedThreeTimes` <br/> `powerConsumption` <br/> `pressedLong`, `pressedOnce `, `pressedTwice` and `pressedThreeTimes` -                                                                                                                                                                                                  |
| `relayRoller`                            | `direction`<br/> `position`<br/> `openRoller`<br/> `closeRoller`<br/> `stopRoller`<br/> `setPositionRoller`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [**sensor**](#sensor)                    | `battery`<br/> - state for battery-powered sensors - [example](#sensor). <br/> `temperature` - Current temperature reading (read-only). <br/> `humidity` - Current humidity % (read-only). <br/> `illuminance` - Light level (_read-only, if supported_) [example](#sensor-for-illuminance). <br/> `motion` / `noMotion` - Motion detected (_read-only, model-dependent_). <br/> `door open` - Door motion detected (_read-only, model-dependent_) [example](#motion-sensor). <br/> `open` / `closed` and `tilt` - special for [door sensors](#door-sensor) |

:::info
Property changes take effect only after the script completes, when the command is sent to the device.
:::

---

### Control and state properties

Each output channel has:

**Control actions**

- `device.oXOn = true` -> turns channel X **ON**.
- `device.oXOff = true` -> turn channel X **OFF**.

**State checks**

- `device.oXPowerConsumption` - returns power consumption state of channel X.

### Buttons ‑ Event properties

Each input channel also has event properties that scripts can react to:

- `oXPressedOnce` - Triggered when the button on channel X is pressed once quickly.
- `oXPressedTwice` - Triggered when the button on channel X is double‑clicked.
- `oXPressedThreeTimes` - Triggered on triple‑click on channel X.
- `oXPressedLong` - Triggered when the button on channel X is held down for a configured duration.

_Where X = 1, 2, 3, 4 and represents the device channel._

### Monitoring:

Each device phase is monitored independently, allowing the device to report voltage and power values per phase.

#### Power (W)

`aPower`, `bPower`, `cPower` - Instantaneous active power per phase.

Use for load distribution, overload detection, and consumption tracking.

#### Voltage (V)

`aVoltage`, `bVoltage`, `cVoltage` - Line voltage per phase.

Use for phase imbalance detection, voltage drop analysis, and supply stability monitoring.

:::Note
For single-phase devices, use `power` and `voltage`.:::

## Examples for common properties:

### Power meter

```js
function when() {
  return powerMeter.aPower == 100;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification(
    "Coffee machine is ON. Current power: " + powerMeter.aPower + " W",
  );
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

This script listens for a single‑press event on a specific button. During initialization, it configures the script to trigger only once when the button is pressed. When that event occurs, the condition becomes **true**, and the script executes its action block: it turns the selected light **OFF** and logs the activity.

---

### Light

```js
var light = deviceFactory.getDevice("x");

function init() {
  light.setTriggerOnAnyChange("on");
  light.setRepeatedTrigger("brightness < 30");
}

function when() {
  return light.brightness < 30;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("Low light!");
}
```

In this automation, the device continuously monitors the brightness level of a color light. A repeated trigger is configured to activate whenever the brightness drops below **30%**. When that condition becomes **true**, the script function sends a notification indicating the problem.

---

### Relay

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

This script automatically **turns ON** the coffee machine at a scheduled time and sends a phone notification when it starts. After powering ON, the script also schedules the output to **turn OFF** after 90 seconds, ensuring the coffee machine does not stay ON longer than intended.

---

### Sensor

```js
var someSensor = deviceFactory.getDevice("x");

function when() {
  return someSensor.battery == 20;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification(
    "Low battery: Your Sensor is at " + someSensor.battery + "%",
  );
}
```

The automation keeps track of the regular sensor's battery level by monitoring its battery property. When the threshold of **20%** is met, the action block sends a phone notification informing the user that the sensor's battery is **low**, including the exact percentage. This provides a simple way to receive timely alerts before the device stops functioning.

---

<!-- prettier-ignore-start -->

### Sensor for illuminance

```js
var lightsensor = deviceFactory.getDevice("x"); // Motion Sensor

function when() {
  return lightSensor.illuminance < 50;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("Low light detected: " + lightSensor.illuminance + " lx");
}
```

<!-- prettier-ignore-end -->

The script monitors the motion sensor's illuminance value and reacts whenever the light level drops below **50 lx**. Once the threshold is crossed, the action block sends a phone notification that reports the current light level, ensuring the user is alerted whenever the environment becomes too dark.

---

### Motion sensor

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function when() {
  return motionSensor.motion;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("Motion detected");
}
```

The logic monitors the motion sensor’s motion property and reacts the moment movement is detected. The condition is evaluated directly inside the **when()** function, which allows the script to trigger as soon as the sensor reports motion. Once the condition becomes true, the **doBlock()** function sends a phone notification informing the user that motion has been detected, providing immediate awareness of activity in the monitored area.

---

### Door sensor

```js
function init() {
  doorSensor.setTriggerOnAnyChange("open");
}

function when() {
  return doorSensor.open == true || doorSensor.tilt != 60;
}

function doBlock() {
  if (doorSensor.open == true) {
    sceneUtils.sendPhoneStandardNotification("Door opened!");
  } else {
    sceneUtils.sendPhoneStandardNotification(
      "Tilt changed: current value is " + doorSensor.tilt,
    );
  }
}
```

<!-- prettier-ignore-end -->

The script monitors two independent states of the door sensor: whether the door is **opened** and whether the **tilt angle** deviates from its expected value. During initialization, it sets up a trigger that reacts to any change in the open property and also binds a condition to the tilt value. This allows the automation to respond instantly to both physical door openings and unusual tilt changes. When either condition becomes **true**, the script sends a phone notification - alerting the user that the door has been **opened** or that the tilt angle has **shifted**, depending on which event occurred. This creates a reliable dual‑purpose alert mechanism for door monitoring.

### Setup through the interface

First, you select the **Snippets**. Then, condition. In the dialog you choose the device you want to use and one of its properties.

<img src="/img/device-properties/add-condition.png" alt="Add condition" width="600" />
