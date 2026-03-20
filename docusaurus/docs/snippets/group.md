---
sidebar_position: 5
id: group
title: What are Device Groups?
sidebar_label: Device Groups
---

Device Groups let you control multiple devices as one unit (all relays in “Living room lights”). In scripts, you create a group variable by referencing its _Group ID_:

```js
var relays = deviceFactory.getGroup(1);
```

<!-- ![Script page add group](images/script-page-add-group.png) -->

Adds a group (multiple devices combined together) variable.

- The group ID is an integer (1,2,3,...), unlike device IDs which are strings.
- A group contains devices of the same type (switches/relays), so one command (ON/OFF) applies consistently to all members.
- Use groups to avoid repeating the same action across many devices and keep scripts simpler.

---

## Example

<!-- prettier-ignore-start -->

```js
const params = {
  illuminanceValue: 50.0,
};

var relays = deviceFactory.getGroup(1);
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < params.illuminanceValue;
}

function doBlock() {
  if (relays.off) {
    relays.on = true;
  } else if (motionSensor.noMotion) {
    relays.off = true;
  }
}
```

<!-- prettier-ignore-end -->

This script is a group motion-light automation. It controls a group based on motion and low light.

- If motion is detected AND it is dark (illuminance < 50) -> turns the relays **ON**.
- When the motion sensor reports **noMotion** -> turns the relays **OFF** (if they were on).

- `params.illuminanceValue` - The darkness threshold.
- `init()` - Sets triggers on motion changes and repeats evaluation while it stays dark.
- `when()` - Condition check -> (motion + dark).
- `doBlock()` - Sends the actual commands to the group.

---

See all of the examples for device groups **[here](https://docs.sp.infn.dev/category/groups)**.

---

In the **Snippets** menu you select the **Group** option. On this dialog you select a group. On the code preview you can see how it looks.

<img src="/img/script-editor/script-page-add-group.png" alt="Script page add group" width="600" />
