# Device properties

Device properties are the fields/values a Shelly device exposes — they describe its current state and measurements.

| **Device** | **Common properties**|
| -----------| ---------------------|
| `emeter`       | aPower, aVoltage, bPower, bVoltage, cPower, cVoltage, powerConsumption, voltage |
| `inputsReader` | o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, o2PressedLong, o2PressedOnce, o2PressedTwice, o2PressedThreeTimes, o3PressedLong, o3PressedOnce, o3PressedTwice o3PressedThreeTimes, o4PressedLong, o4PressedOnce, o4PressedTwice o4PressedThreeTimes, pressedOnce, pressedTwice, pressedThreeTimes, pressedLong |
| `light`        | brightness, off, on, color, temperature |
| `relay`        | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, o1PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes |
| `relayRoller`  | direction, position |
| `sensor`       | battery, illuminance, motion, noMotion, temperature, humidity |
|`doorSensor`    | battery, open, closed, tilt|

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
    unit: "seconds"
  });
}
```

**Button**

```js
var button = deviceFactory.getDevice("x"); // Button
var light = deviceFactory.getDevice("y"); // Light

function init(){
	button.setTriggerOnce("o1PressedOnce");
}

function when(){ 
  return button.o1PressedOnce;
}

function doBlock(){
  light.off = true;
  sceneUtils.logActivity("Button pressed once -> light is OFF");
}
```

**Light**

```js
var light = deviceFactory.getDevice("x");  // Light

function init() {
  light.setTriggerOnAnyChange("on");
}

function when() {
  return light.on;
}

function doBlock() {
  if (light.on){
    sceneUtils.logActivity("Light is ON"); 
  }
  else {
    sceneUtils.logActivity("Light is OFF"); 
  }
}
```

```js
var light = deviceFactory.getDevice("x");  // Light

function init() {
    colorLight.setRepeatedTrigger("brightness < 30");
}

function when() {
    return colorLight.brightness < 30;
}

function doBlock(){
  colorLight.brightness = 40;
  sceneUtils.logActivity("Light brightness raised to 40%");
}
```

**Motion sensor**

```js
var motionSensor = deviceFactory.getDevice("x");  // Motion Sensor

function init() {
  motionSensor.setCondition("battery");
}

function when() {
  return motionSensor.battery == 20;
}

function doBlock(){
  sceneUtils.sendPhoneStandardNotification({
    message: "Low battery: Motion Sensor is at " + motionSensor.battery + "%",
    delay: 0,
    unit: "seconds"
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
    unit: "seconds"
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
    unit: "seconds"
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
    unit: "seconds"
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

### eMeter

- **power** – instantaneous power (W) (read-only).
- **voltage** – measured voltage (V) (read-only).

## Device's channels

o1, o2, o3, o4 represent the output channels of a multi‑channel Shelly device.
Each channel corresponds to a separate relay or logical output that can be controlled independently.


**`✏️ Channels are specifically for relays and buttons`**


### Typical meaning

- o1 -> Output / Relay Channel 1
- o2 -> Output / Relay Channel 2
- o3 -> Output / Relay Channel 3
- o4 -> Output / Relay Channel 4
  
These channels appear in scripts as properties of the device object, allowing you to read states, control outputs, and react to button events.

### Control and state properties

Each output channel has:

**Control actions**
- `device.o1On = true` -> turns channel 1 **ON**
- `device.o1Off = true` -> turn channel 1 **OFF**
- Same pattern for o2, o3, o4

State checks
- `device.o1PowerConsumption` -> returns power consumption state

### Button‑Event properties

Each input channel also has event properties that scripts can react to.
For each channel (o1–o4), you get:
- oXPressedOnce
- oXPressedTwice
- oXPressedThreeTimes
- oXPressedLong
Where X = 1, 2, 3, 4

#### What this event properties mean

**1. oXPressedOnce**
Triggered when the button on channel X is pressed once quickly.

**2. oXPressedTwice**
Triggered when the button is double‑clicked.

**3. oXPressedThreeTimes**
Triggered on triple‑click.

**4. oXPressedLong**
Triggered when the button is held down for a configured duration.

**Use cases:**

- Toggle a light
- Start a simple action
- Increment a counter
- Trigger a different scene
- Switch a device to a secondary mode
- Start automation (e.g., "Goodnight" routine)
- Emergency actions
- Special scenes
- Reset logic
- Dim lights
- Start/stop a long‑running action
- Toggle multiple devices at once

## Device's phases

Energy‑monitoring devices support three‑phase electrical systems. The device exposes three separate measurement channels, typically labeled:

- **a** -> Phase A
- **b** -> Phase B
- **c** -> Phase C

Each phase is monitored independently, allowing the device to report voltage and power values per phase.

### Per‑Phase measurement properties

There are two measurement types for each phase:

**1. Power Measurements**

- aPower
- bPower
- cPower
  
These represent the instantaneous active power (in watts) measured on each phase.

**Use cases:**

- Monitoring load distribution
- Detecting overload on a specific phase
- Tracking consumption patterns in multi‑phase installations

**2. Voltage Measurements**

- aVoltage
- bVoltage
- cVoltage

These represent the line voltage (in volts) measured on each phase.

**Use cases:**

- Detecting phase imbalance
- Identifying voltage drops or phase loss
- Ensuring stable supply across all phases
