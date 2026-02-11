---
sidebar_position: 8
---

# Device ID

To interact with a specific device, you must first obtain its unique identifier, known as the **Device ID**. This ID is required for all device-specific operations.

<img src="/img/script-editor/get-device-id.png" alt="Retrieve Device ID" width="600" />

<!-- ![Retrieve Device ID](images/get-device-id.png) -->

**Accessing the Device ID**
The Device ID can be retrieved through the Shelly Control web interface or in the script.

### Access via Web Interface

- Navigate to the **All Devices** tab in the Shelly Control dashboard.
- Select the desired device from the list.
- In the device detail panel (on the right side), locate the field labeled Device ID.
- Copy the value displayed. This is the unique identifier.

### Usage Notes

- The Device ID is globally unique within your account.
- It remains constant unless the device is removed and re-added.
- Device IDs are case-sensitive and must be used exactly as returned.

## Device ID from a Group

In Shelly Control, devices can be organized into logical groups to simplify management and access. To retrieve the unique identifier (Device ID) of a specific device within a group, follow the structured navigation flow described below.

<img src="/img/script-editor/get-device-id-group.png" alt="Retrieve Device ID from a Group" width="600" />

<!-- ![Retrieve Device ID from a Group](images/get-device-id-group.png) -->

<img src="/img/script-editor/get-device-id-group-2.png" alt="Retrieve Device ID from a Group" width="600" />

<!-- ![Retrieve Device ID from a Group](images/get-device-id-group-2.png) -->

### Step-by-Step Access Flow

**1. Select a Group**
Navigate to the All Groups section in the Shelly Control interface. From the list of available groups, select the group that contains the target device. Each group represents a collection of devices logically grouped by location, function, or user-defined criteria.

**2. View Devices in the Group**
Once a group is selected, the interface displays all devices assigned to that group. Each device is represented by a card showing its name, status, and basic controls.

**3. Select a Device**
Click on the desired device within the group to open its detailed view. This action brings up the device-specific configuration panel, displayed on the right side of the interface.

**4. Access Device Settings**
Within the device detail panel, locate and open the Settings section. This area provides access to advanced configuration options, firmware details, network parameters, and system metadata.

**5. Locate the Device ID**
In the settings panel, locate the field labeled Device ID. This field contains the globally unique identifier for the selected device. The Device ID is required for all operations targeting this device.

### Usage Notes

- Device IDs are case-sensitive and must be used exactly as displayed.
- The Device ID remains constant unless the device is removed and re-added to the system.
- Devices may also display additional identifiers such as MAC address, IP address, and model number, which can be useful for diagnostics.
