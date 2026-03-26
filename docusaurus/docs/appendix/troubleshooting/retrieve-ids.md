---
sidebar_position: 3
id: retrieve-ids.md
title: Retrieving IDs for Scripts and integrations
sidebar_label: Retrieve IDs
---

Automation scripts and advanced integrations often require access to internal identifiers. These identifiers allow scripts to reference devices, device groups, and scenes. All IDs can be retrieved directly from the Shelly Control interface without additional tools.

:::info
This page explains the different types of IDs, how to obtain them, and how they are used in scripts.
:::

---

## Types of IDs

Several types of identifiers may be required when writing or extending automation scripts:

- **Device ID** - A unique string used to reference a specific device.

```js
Shelly.getDevice("177XXO1234567");
```

- **Group ID** - A numeric identifier representing a device group.

```js
Shelly.getGroup(1);
```

- **Scene ID** - A unique string used to reference a specific scene.

```js
Shelly.getScene("177XXO1234567");
```

These IDs ensure that your script interacts with the correct elements in the system.

---

### Device ID

To interact with a specific device in a script, you must first obtain its device ID. This identifier is required for all device operations, such as reading sensor values or controlling outputs.

<img src="/img/script-editor/get-device-id.png" alt="Retrieve Device ID" width="600" />

### Accessing the device ID

The device ID can be retrieved either through the Shelly Control web interface or directly within a script.

**Access via web interface**

- Open the All Devices tab in the Shelly Control dashboard.
- Select the device you want to work with.
- In the detail panel on the right, locate the field labeled **Device ID**.
- Copy the displayed value. This is the unique identifier used in scripts.

**Usage Notes**

- The device ID is globally unique within your account.
- It remains constant unless the device is removed and added again.
- Device IDs are case‑sensitive and must be used exactly as shown.

---

### Device ID from a device group

Devices can be organized into groups for easier management. You can retrieve a device’s ID directly from its group view.

#### 1. Select a group

Navigate to **All Groups** and choose the group containing the target device.

#### 2. View devices in the group

The interface displays all devices assigned to the selected group.

#### 3. Select a device

Click the device to open its detailed configuration panel.

#### 4. Open device settings

In the detail panel, access the settings section to view advanced information.

#### 5. Locate the device ID

Find the field labeled **Device ID**. This is the identifier required for scripting.

<img src="/img/script-editor/get-device-id-group.png" alt="Retrieve Device ID from a Group" width="600" />
<img src="/img/script-editor/get-device-id-group-2.png" alt="Retrieve Device ID from a Group" width="600" />

---

### Scene ID

To perform operations on a specific scene - such as triggering it from a script-you must obtain its scene ID. This identifier uniquely identifies the scene within your account.

**Access via web interface**

- Open the **All Scenes** tab in the Shelly Control dashboard.
- Select the scene you want to reference.
- In the detail panel on the right, locate the **Scene ID** field.
- Copy the displayed value for use in your script.

<img src="/img/script-editor/get-scene-id.png" alt="Retrieve Scene ID" width="600" />
