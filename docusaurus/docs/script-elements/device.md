---
title: Devices
sidebar_position: 1
---

A device is a physical Shelly product that connects to your network and can be monitored and controlled through the editor. They provide controls (on/off, brightness, open/close), states (current status) and measurements (power, energy, temperature, humidity, etc., depending on the device model).

## Device as a variable

Each Shelly device should be represented by a variable. Declare it at the beginning or use the device interface to set it up:

- **Room** - where the device is located. This helps organize devices and ensures the correct device list is shown.
- **Device** - you want to associate with the variable. Only devices available in the selected room will appear.

```js
var bedroomTemperature = Shelly.getDevice("x"); // Bedroom Temperature
```

The device is now linked to the variable and can be used in scripts.

:::important
All devices used in a Scene must have their **own variables** defined at the beginning of every Script. This makes the device easy to access and control in the Script and ensures the automation can always use its current state.
:::

#### Example

This script turns on two different lights in the house when the door opens between 5 p.m. and 3 a.m. The trigger is used to define the event that starts the scene and sets the door sensor to trigger once. Then the active time condition is checked. If it is true, the lights turn on.

```js title="one-time-door-trigger.js" file=../scripts/one-time-door-trigger.js

```

<!-- <img src="/img/script-editor/script-page-add-device.png" alt="Script page add nested scene" width="600" /> -->

## Device's channels

The different Shelly devices could have multiple output and/or input channels.

- **o1**, **o2**, **o3** and **o4** represent the output channels of a multi‑channel Shelly devices.
  Each channel corresponds to a separate relay or logical output that can be controlled independently.
- **i1**, **i2** - represent the input channels of Shelly devices.

These channels appear in scripts as properties of the device object, allowing you to read states, control outputs and react to button event properties.
:::warning
Channels are specifically and different for relays and buttons.
:::

## Device's phases

Some of the energy‑monitoring Shelly devices support three‑phase electrical systems. The device exposes three separate measurement channels, typically labeled:

- **a** -> Phase A.
- **b** -> Phase B.
- **c** -> Phase C.

## Device common properties

Device objects in a script mirror the properties of the physical devices. These properties can be read at any time to check the current state and many are writable directly from the script.

| **Device and script example**                                                                               | **Common properties**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**emeter**](https://docs.sp.infn.dev/examples/devices/emeter/high-power-usage-boiler)                      | `[a, b, c]Power` - instantaneous active power (W) per phase (_read-only_). <br/> `[a, b, c]Voltage` - measured voltage (V) per phase (_read-only_). <br/> _Where a, b, c are optional and represent the [phase](#devices-phases)._ <br/>`powerConsumption` - returns power [consumption](#control-and-state-properties) state (_read-only_). <br/> `voltage` and `power` - for single-phase devices.                                                                                                                                                                                                                                                                                                                                                                                  |
| [**inputsReader** / **button**](https://docs.sp.infn.dev/examples/devices/button/toggle-light-button-press) | `[oX]PressedLong` - triggered when the button is held down for a configured duration. <br/> `[oX]PressedOnce` - triggered when the button on channel X is pressed once quickly. <br/> `[oX]PressedTwice` - triggered when the button is double‑clicked.<br/> `[oX]PressedThreeTimes` - triggered on triple‑click. <br/> _Where oX is optional and represents the [channel](#devices-channels)._ <br/> _X = 1, 2, 3 or 4_                                                                                                                                                                                                                                                                                                                                                              |
| [**light**](https://docs.sp.infn.dev/examples/devices/light/low-brightness-alert)                           | `brightness` - dim level 0-100 (_read + write, dimmers only_). <br/> `on` and `off` - light ON/OFF (_read + write_). <br/> `color` and `temperature` - color / white temperature (_read + write, bulbs only_).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [**relay**](https://docs.sp.infn.dev/examples/devices/relay/weekend-morning-coffee)                         | `aPower` <br/> `connected` , `i1Connected` and `i1NotConnected` <br/> `o1Off` / `o1On` - relay ON/OFF (_read + write_). <br/> `[oX]PowerConsumption` <br/> `[oX]PressedLong`, `[oX]PressedOnce`, `[oX]PressedTwice` and `[oX]PressedThreeTimes` <br/> `powerConsumption` <br/> `pressedLong`, `pressedOnce`, `pressedTwice` and `pressedThreeTimes`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [**relayRoller**](https://docs.sp.infn.dev/examples/time-conditions/blinds-staggered-close)                 | `turnOn`<br/> `turnOff`<br/> `openRoller`<br/> `closeRoller`<br/> `stopRoller`<br/> `setPositionRoller`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [**sensor**](https://docs.sp.infn.dev/examples/devices/sensor/low-battery-active-time)                      | `battery`- state for battery-powered sensors - [example](https://docs.sp.infn.dev/examples/devices/sensor/low-battery-active-time). <br/> `temperature` - Current temperature reading (read-only). <br/> `humidity` - Current humidity % (read-only). <br/> `illuminance` - Light level (_read-only, if supported_) [example](https://docs.sp.infn.dev/examples/devices/sensor/low-light-alert). <br/> `motion` / `noMotion` - Motion detected (_read-only, model-dependent_). <br/> `door open` - Door motion detected (_read-only, model-dependent_) [example](https://docs.sp.infn.dev/examples/devices/sensor/motion-detection-alert). <br/> `open` / `closed` and `tilt` - special for [door sensors](https://docs.sp.infn.dev/examples/devices/sensor/door-status-notification) |

:::info
Property changes take effect only after the script completes, when the command is sent to the device.
:::

### Control and state properties

Each output channel has:

**Control actions**

- `device.oXOn = true` -> turns channel X **ON**.
- `device.oXOff = true` -> turn channel X **OFF**.

**State checks**

- `device.oXPowerConsumption` - returns power consumption state of channel X.

### Buttons ‑ event properties

Each input channel also has event properties that scripts can react to:

- `oXPressedOnce` - Triggered when the button on channel X is pressed once quickly.
- `oXPressedTwice` - Triggered when the button on channel X is double‑clicked.
- `oXPressedThreeTimes` - Triggered on triple‑click on channel X.
- `oXPressedLong` - Triggered when the button on channel X is held down for a configured duration.

_Where X = 1, 2, 3, 4 and represents the device channel._

### Monitoring

Each device phase is monitored independently, allowing the device to report voltage and power values per phase.

#### Power (W)

`aPower`, `bPower`, `cPower` - Instantaneous active power per phase.

Use for load distribution, overload detection and consumption tracking.

#### Voltage (V)

`aVoltage`, `bVoltage`, `cVoltage` - Line voltage per phase.

Use for phase imbalance detection, voltage drop analysis and supply stability monitoring.

:::note
For single-phase devices, use `power` and `voltage`.
:::

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#devices)**.
