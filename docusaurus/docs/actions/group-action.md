---
sidebar_position: 5
---

# Device Group Action

Device Group Actions target an entire group. Group is a collection of devices of the same type (relays, lights, plugs, dimmers, covers, etc.). Instead of controlling each device individually, a Device group action applies a single command to all members at once, ensuring synchronized and consistent behavior.
They are essential for building clean, scalable automations where multiple devices must act together.

## How to use them?

You can select a group and apply an action such as turning all relays **ON** or **OFF**.
This allows scenes to manage entire device clusters with one instruction.

```js
var relays = Shelly.getGroup(1);

relays.turnOn();
```

```js
var relays = Shelly.getGroup(1);

relays.turnOff();
```

## Group types

- **Light**
  - `on`
  - `off`
  - `color`
  - `temperature`
  - `brightness`
- **Relay**
  - `turnOn`
  - `turnOff`
- **Roller**
  - `turnOn`
  - `turnOff`
  - `openRoller`
  - `closeRoller`
  - `stopRoller`
  - `setPositionRoller`
- **Thermostat**
  - `battery`
  - `temperature`

## Available Device Group Actions

### `turnOn()`

- Every device in the group receives an on command.
- Devices that are already on remain unchanged.
- Ensures synchronized activation.

### `turnOff()`

- Every device receives an off command.
- Devices already off remain unchanged.
- Guarantees consistent shutdown.

### `color()`

- Applies the same color to every light.
- Lights already on keep their state but change color.

### `temperature()`

- Changes all lights to the same white temperature (warm -> cool).
- Keeps brightness and power state unchanged.

### `brightness()`

- Sets the brightness percentage for all lights in the group.
- Devices stay ON and only adjust intensity.

### `openRoller()`

- Sends an open command to every roller.
- Rollers already fully open remain unchanged.

### `closeRoller()`

- Sends a close command to every roller.
- Rollers already closed stay as they are.

### `stopRoller()`

- Stops all rollers immediately.
- Useful for partial positioning.

### `setPositionRoller()`

- Applies the same target position to every roller.
- Rollers adjust individually but end aligned.
- Ideal for precise control.

### `battery()`

- Collects battery status from each device.
- Does not change thermostat state.
- Useful for monitoring.

### `temperature()`

- Fetches the current measured temperature from each thermostat.
- Does not modify device settings.

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#device-group-action)**.
