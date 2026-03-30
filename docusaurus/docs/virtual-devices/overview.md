---
sidebar_position: 1
id: virtual-devices-editor
title: How to use virtual devices?
sidebar_label: Using virtual devices
---

A **virtual device** is a software‑based device that lives inside a physical Shelly device. It behaves like a normal device, but all of its states and controls exist only in software. This makes it possible to create automations that use custom values or logic that do not come from real sensors or relays. Virtual devices are groups of **virtual properties (components)** attached to a physical device.

A **virtual component** is an individual property created inside a device. It has no physical representation, but it can be added through the device interface and updated by a script running on that device. Virtual components can store numbers, booleans, text values, button controls and enums. They are useful for keeping script data and sharing values between script runs.

Virtual components can be organized into **virtual groups**. A virtual group is a named container that contains multiple virtual components into one structured set. Groups help keep related logic together, make the UI cleaner, and can optionally be exposed as a virtual device for easier use.

To use virtual components, they must first be created and placed inside a group. Each Shelly device can have up to 10 virtual components (IDs 200 - 299), and these components extend the device with new properties defined by the user.

```javascript
var button = Virtual.getDevice("x_201"); // x is your ID
```

For more details about how virtual components work, see this <a href="https://shelly-api-docs.shelly.cloud/gen2/DynamicComponents/Virtual/" target="_blank"><strong>documentation</strong></a>.

:::note
**Virtual properties** make it possible to store custom states, trigger actions, or pass information between different parts of your automation logic.
:::

Virtual devices are used to:

- Represent modes (e.g., Home, Away, Armed, Disarmed).
- Store logical states that automations can read or modify.
- Expose script‑controlled values (booleans, numbers, buttons) as if they were real devices.
- Interact with Scenes, Groups, and Scripts just like physical devices.

---

## Example

```js title="homeaway-ac-off.script.js" file=../scripts/homeaway-ac-off.script.js

```

This script listens for any change in the **homeAway** virtual device. When the device’s on state becomes false (meaning the home is set to “away”), the script automatically turns the AC off. The script ensures that the AC is disabled whenever the home is not in “home” mode.

---

## Adding a device in the Script editor

**1. Open the Script editor**

Navigate to the Script editor and open the script where you want to use the virtual device.

**2. Click the Snippets button**

Inside the right‑side panel of the Script editor, locate the _Snippets_ button.

<img src="/img/virtual-devices/virtual-device-add-menu.png" alt="Script editor - Snippets" width="auto" height="500"/>

<!-- ![Script editor - Add](images/virtual-device-add-menu.png) -->

This button is used to insert new elements into your script, such as:

- Devices.
- Conditions.
- Actions.
- Groups.
- Global variables.
- Time conditions.
- Solar conditions.
- Nested scenes.

---

## More examples

- **[Homeaway AC off](https://docs.sp.infn.dev/virtual-devices/homeaway-ac-off)**
- **[Automatically control AC](https://docs.sp.infn.dev/virtual-devices/ac-temp-home-mode)**
- **[Virtual conditions check](https://docs.sp.infn.dev/virtual-devices/virtual-conditions-check)**

---

**3. Select a device**

From the dropdown list that appears, choose Device.
This option allows you to insert a reference to any device available in your Shelly account - including virtual devices.

<!-- ![Add virtual device](images/add-virtual-device.png) -->

A selection window will open, listing all devices associated with your account.
Virtual devices appear in this list alongside physical devices.
Select the virtual device you want to use.
Once selected, the Script Editor will automatically insert the device reference into your script.

Virtual devices can be bound to a room, just like physical devices.
Selecting a room filters the list of devices so that you only see devices assigned to that location.

<img src="/img/virtual-devices/add-virtual-device.png" alt="Add virtual device" width="600" />
