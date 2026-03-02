---
sidebar_position: 1
---

# Virtual devices

A virtual device is a software-created device inside the Shelly Control. It has controls and states like a real device, but it’s used to represent and operate non-Shelly / third‑party equipment from the same Shelly interface. This enables unified control of all your smart products, regardless of brand, in one app.
They are used in Scenes, Groups, and dashboards for consistent automation and organization

## Selecting a device

You select a device from the all devices list that is online. Once a device is chosen, a configuration panel appears on the right side of the screen. This panel provides access to all available management options for that device.

## Filter All devices list

Once virtual devices have been created, they can be viewed directly from the All Devices page by applying the **Virtual Devices** filter. This allows you to quickly isolate and manage only the virtual devices.

<img src="/img/virtual-devices/filter-virtual-devices.png" alt="Filter virtual devices" width="600" />

<!-- ![Filter virtual devices](images/filter-virtual-devices.png) -->

**Applying the Virtual Devices Filter**

- Open the filter menu by selecting the filter icon located next to the search bar.
  The filter panel provides several filtering options for narrowing down the device list.
- Enable the Virtual Devices filter. When this option is selected, the device list is restricted to show only items classified as _Virtual Device_.
- The page updates automatically.
  Only virtual devices appear in the grid, each labeled with its name, current state, and standard device controls.

**Purpose of the Filter**

This helps you with:

- Quickly locate all virtual devices created through the Components and Groups workflows
- Manage or edit virtual devices without navigating through physical device entries
- Validate that newly created virtual groups or components have been successfully exposed as virtual devices
- Maintain a clean and organized overview
