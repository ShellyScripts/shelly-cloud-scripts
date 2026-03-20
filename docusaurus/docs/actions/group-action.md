---
sidebar_position: 5
---

# Device Group Action

Device Group Аctions target an entire group. Group is a collection of devices of the same type (relays, lights, plugs, dimmers, covers, etc.). Instead of controlling each device individually, a Device group action applies a single command to all members at once, ensuring synchronized and consistent behavior.
They are essential for building clean, scalable automations where multiple devices must act together.

---

## Where Device Group Аctions are used

There are used inside the `doBlock()` function. You can select a group and apply an action such as turning all relays **ON** or **OFF**.
This allows scenes to manage entire device clusters with one instruction.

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

---

## Available Device Group Actions

#### 1. Turn on

**Purpose** - `turnOn()` turns all devices in the group **ON**.

**Behavior:**

- Every device in the group receives an **ON** command.
- Devices that are already **ON** remain unchanged.
- Ensures synchronized activation.

**Use cases:**

- Turning **ON** all indoor lights at sunset.
- Powering all heaters when it is cold.

#### 2. Turn off

**Purpose** - `turnOff()` turns all devices in the group **OFF**

**Behavior:**

- Every device receives an **OFF** command.
- Devices already **OFF** remain unchanged.
- Guarantees consistent shutdown.

**Use cases:**

- Turning **OFF** all lights when leaving home.
- Cutting power to all appliances at night.
- Disabling all relays in a workshop or garage.

---

You press **Snippets**, then **Action**, and select the **Group** tab. In the dialog you pick a device group such as relays, lights, or plugs. Then, you apply a command to all devices inside it.

<img src="/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />
