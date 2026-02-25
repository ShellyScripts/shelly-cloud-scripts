---
sidebar_position: 2
id: virtual-devices-editor
title: Using virtual devices in the editor
sidebar_label: Using virtual devices
---

Virtual devices allow you to create software‑only controls that behave like real devices inside the platform. They can be used in Scenes, Groups, and Scripts, making them extremely useful for automation logic, mode switching, and storing custom states.
This section explains how to add a virtual device inside the Script Editor using the interface.

## What Is a Virtual Device?

A virtual device is a device that exists only in software. It does not correspond to a physical Shelly module but behaves like one inside the system.

Virtual devices are used to:

- represent modes (e.g., Home, Away, Armed, Disarmed).
- store logical states that automations can read or modify.
- expose script‑controlled values (booleans, numbers, buttons) as if they were real devices.
- interact with Scenes, Groups, and Scripts just like physical devices.

They are ideal when your automation logic requires a state or control that does not come from a physical sensor or relay.

## Adding a Virtual Device in the Script Editor

**1. Open the Script Editor**

Navigate to the Script Editor and open the script where you want to use the virtual device.

**2. Click the Add Button**

Inside the left‑side panel of the Script Editor, locate the _Add_ button.

<img src="/img/virtual-devices/virtual-device-add-menu.png" alt="Script editor - Add" width="auto" height="500"/>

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

**3. Select Device**

From the dropdown list that appears, choose Device.
This option allows you to insert a reference to any device available in your Shelly account — including virtual devices.

**4. Choose the Virtual Device**

<img src="/img/virtual-devices/add-virtual-device.png" alt="Add virtual device" width="600" />

<!-- ![Add virtual device](images/add-virtual-device.png) -->

A selection window will open, listing all devices associated with your account.
Virtual devices appear in this list alongside physical devices.
Select the virtual device you want to use.
Once selected, the Script Editor will automatically insert the device reference into your script.

Virtual devices can be bound to a room, just like physical devices.
Selecting a room filters the list of devices so that you only see devices assigned to that location.

```javascript
var group200 = deviceFactory.getDevice("x_200"); // group200
```
