---
sidebar_position: 3
---

# Device's channels

o1, o2, o3, o4 represent the output channels of a multi‑channel Shelly device.
Each channel corresponds to a separate relay or logical output that can be controlled independently.

:::warning
Channels are specifically for relays and buttons.
:::

### Typical meaning

- o1 -> Output / Relay Channel 1.
- o2 -> Output / Relay Channel 2.
- o3 -> Output / Relay Channel 3.
- o4 -> Output / Relay Channel 4.

These channels appear in scripts as properties of the device object, allowing you to read states, control outputs, and react to button events.

### Control and state properties

Each output channel has:

**Control actions**

- `device.o1On = true` -> turns channel 1 **ON**.
- `device.o1Off = true` -> turn channel 1 **OFF**.
- Same pattern for o2, o3, o4.

State checks

- `device.o1PowerConsumption` -> returns power consumption state.

### Button‑Event properties

Each input channel also has event properties that scripts can react to.
For each channel (o1–o4), you get:

- oXPressedOnce.
- oXPressedTwice.
- oXPressedThreeTimes.
- oXPressedLong.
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

- Toggle a light.
- Start a simple action.
- Increment a counter.
- Trigger a different scene.
- Switch a device to a secondary mode.
- Start automation (e.g., "Goodnight" routine).
- Emergency actions.
- Special scenes.
- Reset logic.
- Dim lights.
- Start/stop a long‑running action.
- Toggle multiple devices at once.
