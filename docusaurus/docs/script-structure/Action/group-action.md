---
sidebar_position: 4
---

# Group action

Group actions target an entire group. Group is a collection of devices of the same type (relays, lights, plugs, dimmers, covers, etc.). Instead of controlling each device individually, a Group action applies a single command to all members at once, ensuring synchronized and consistent behavior.
They are essential for building clean, scalable automations where multiple devices must act together.

<img src="/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />
<!-- ![Script page add group action](images/script-add-group-action.png) -->

### Where Group actions are used

There are used inside the **doBlock** function. You can select a Group and apply an action such as turning all relays **ON** or **OFF**.
This allows Scenes to manage entire device clusters with one instruction.

```js
var relays = deviceFactory.getGroup(1);

function doBlock() {
  relays.turnOn();
}
```

```js
var relays = deviceFactory.getGroup(1);

function doBlock() {
  relays.turnOff();
}
```

### Available Group actions

#### 1. turnOn()

**Purpose** - turns all devices in the Group **ON**

**Behavior:**

- Every device in the Group receives an **ON** command
- Devices that are already **ON** remain unchanged
- Ensures synchronized activation

**Use cases**

- Turning **ON** all indoor lights at sunset
- Powering all heaters when it is cold

#### 2. turnOff()

**Purpose** - turns all devices in the Group **OFF**

**Behavior:**

- Every device receives an **OFF** command
- Devices already **OFF** remain unchanged
- Guarantees consistent shutdown

**Use cases:**

- Turning **OFF** all lights when leaving home
- Cutting power to all appliances at night
- Disabling all relays in a workshop or garage
