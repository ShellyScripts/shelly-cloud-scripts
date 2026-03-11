---
sidebar_position: 1
id: overview
title: Devices and Variables
sidebar_label: Definition
---

A device is a physical Shelly product that connects to your network and can be monitored and controlled through the editor. Devices provide controls (on/off, brightness, open/close), states (current status), and measurements (power, energy, temperature, humidity, etc., depending on the model).

---

## Device as a Variable

When creating a new variable, you can link it to an existing device. In the Add device dialog you select 2 things:

- **Room**

  Choose the room where the device is located. This helps organize devices and ensures the correct device list is shown.

- **Device**

  After selecting a room, choose the specific device you want to associate with the variable. Only devices available in the selected room will appear.
  The device is now linked to the variable and can be used in scripts.

```js
var bedroomTemperature = deviceFactory.getDevice("x"); // Bedroom Temperature
```

:::info
All devices used in a Scene must have their **own variables** defined at the beginning of every Script. This makes the device easy to access and control in the Script, and ensures the automation can always use its current state.
:::

---

<img src="/img/script-editor/script-page-add-device.png" alt="Script page add nested scene" width="600" />
