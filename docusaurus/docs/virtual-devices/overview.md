---
sidebar_position: 1
id: virtual-devices-editor
title: How to use virtual devices?
sidebar_label: Using virtual devices
---

A **virtual device** is a software‑based device that lives inside a physical Shelly device. It behaves like a normal device, but all of its states and controls exist only in software. This makes it possible to create automations that use custom values or logic that do not come from real sensors or relays. Virtual devices are groups of **virtual properties (components)** attached to a physical device.

A **virtual component** is an individual property created inside a device. It has no physical representation, but it can be added through the device interface and updated by a script running on that device. Virtual components can store numbers, booleans, text values, button controls and enums. They are useful for keeping script data and sharing values between script runs.

Virtual components can be organized into **virtual groups**. A virtual group is a named container that contains multiple virtual components into one structured set. Groups help keep related logic together, make the UI cleaner, and can optionally be exposed as a virtual device for easier use.

To use virtual components, they must first be created and placed inside a group. Each Shelly device can have up to 10 virtual components (IDs 200–299), and these components extend the device with new properties defined by the user.

For more details about how virtual components work, see this **[documentation](https://shelly-api-docs.shelly.cloud/gen2/DynamicComponents/Virtual/)**.

:::note
**Virtual properties** make it possible to store custom states, trigger actions, or pass information between different parts of your automation logic.
:::

Virtual devices are used to:

- Represent modes (e.g., Home, Away, Armed, Disarmed).
- Store logical states that automations can read or modify.
- Expose script‑controlled values (booleans, numbers, buttons) as if they were real devices.
- Interact with Scenes, Groups, and Scripts just like physical devices.

They are ideal when your automation logic requires a state or control that does not come from a physical sensor or relay.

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

```javascript
var button = deviceFactory.getDevice("x_201"); // x is your ID
```

<img src="/img/virtual-devices/add-virtual-device.png" alt="Add virtual device" width="600" />

---

## Filter all devices list

Once virtual devices have been created, they can be viewed directly from the All Devices page by applying the **Virtual Devices** filter. This allows you to quickly isolate and manage only the virtual devices.

**Applying the Virtual devices filter**

- Open the filter menu by selecting the filter icon located next to the search bar.
  The filter panel provides several filtering options for narrowing down the device list.
- Enable the Virtual Devices filter. When this option is selected, the device list is restricted to show only items classified as _Virtual Device_.
- The page updates automatically.
  Only virtual devices appear in the grid, each labeled with its name, current state, and standard device controls.

**Purpose of the filter**

This helps you with:

- Quickly locate all virtual devices created through the Components and Groups workflows.
- Manage or edit virtual devices without navigating through physical device entries.
- Validate that newly created virtual groups or components have been successfully exposed as virtual devices.
- Maintain a clean and organized overview.

<img src="/img/virtual-devices/filter-virtual-devices.png" alt="Filter virtual devices" width="600" />
