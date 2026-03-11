---
sidebar_position: 3
id: script
title: What is a Scene Script?
sidebar_label: Scene Script
---

A **Script** is a custom automation program executing user-defined logic. Scripts enable advanced, stateful automations extending beyond standard configurations, allowing complex logic, internal state maintenance, and event reactions.

_For the Shelly device script, find more details [here](https://docs.sp.infn.dev/Introduction/script#example)._

_To understand the difference between Device Script and Scene Script, check [here](https://docs.sp.infn.dev/Introduction/script/#device-scripts)_

**Scene Scripts** execute in the cloud, do not consume device resources, and provide a global automation layer across the entire user profile. It extends the Scene capabilities and allows you to define dynamic behaviors, evaluate runtime conditions, manage device states, and orchestrate complex workflows across multiple devices.

:::info
_Scene Scripts interact only with online devices._
:::

## Use cases and key features

1. **Cloud execution -** Scene Scripts run in the cloud and do not consume device resources. They operate only with devices that are currently online.
2. **Access to all devices -** They can react to events from any device, read device data (sensors, states, power), and send commands to any device in the user profile.
3. **Group control -** Scene Scripts can send commands to device groups, enabling synchronized actions (e.g., turning off all lights).
4. **Global context awareness -** Scripts can use cloud context data such as sunrise/sunset times, weather information, and user profile data (device states, rooms, groups).
5. **Global variables -** Scripts can share data using global variables, enabling communication, synchronization, and shared state between scripts.
6. **Cross-device event handling -** Scripts can react to events from multiple devices and evaluate complex multi-device conditions, enabling whole-home automation logic.

Scene Scripts can evaluate complex mathematical formulas using values chosen by the user or retrieved from any device. This allows implementing advanced conditions such as calculated thresholds, dynamic limits, proportional logic, or multi‑sensor computations that are not possible with standard Scenes.

## Scene Scripts key features

#### 1. Execution environment

- Scene Scripts run in the cloud.
- They do not consume device resources.
- They continue to operate only with the devices that are currently online.

#### 2. Access to all devices

- They can react to events coming from any device in the user’s profile.
- They can read information from all devices (sensors, states, power readings, etc.).
- They can send commands to any device, not only one.

#### 3. Group control

- Scene Scripts can send group commands.
- Useful for synchronized actions (e.g., turn off all lights in a group).

#### 4. Global context awareness

Scene Scripts have access to cloud‑based contextual information, including:

- **Sunrise and sunset times** - Automatically adjusted for the user’s location.

- **Weather information** - Temperature, humidity, conditions.

- **User's profile data** - Device states, room assignments, groups, and more.

#### 5. Global Variables

- Scene Scripts can share information between scripts.
- Global variables allow scripts to communicate, synchronize, or maintain shared state.
- Enables multi‑script automation ecosystems.

#### 6. Cross‑device event handling

Scene Scripts can react to:

- Events from any device.
- Combined events from multiple devices.
- Complex multi‑device conditions. This makes them ideal for whole‑home logic.

## Create a new Scene Script

After logging into [**Shelly Cloud**](https://control.shelly.cloud/) or [**Shelly Smart Control App**](https://www.shelly.com/pages/shelly-app), use the **JS** button to start the process.

You can start from either a predefined **template** or a fully **custom** configuration.

- **_Template_** - Provides a list with predefined automation logic covering common use cases. The templates include preconfigured triggers, conditions, and actions, making them suitable for quick setup or as a starting point for further customization.

- **_Custom_** - Opens a blank script page in the editor where you define all triggers, conditions, and actions manually. This option is recommended when predefined templates do not match your specific automation requirements or when implementing advanced scripting logic.

<!-- When scripting a scene with the **_JS Editor_**, whether starting from a **Template** or a **Custom** scene, you can use **Snippets** to quickly add ready-to-use components to your script. -->

:::info
When scripting a scene with the **_JS Editor_**, whether starting from a **Template** ([more info](https://docs.sp.infn.dev/script-creation/template-scene/)) or a **Custom Scene** ([more info](https://docs.sp.infn.dev/script-creation/custom-script-scene)), you can use **Script elements** ([more info](https://docs.sp.infn.dev/category/script-elements)) to quickly add ready-to-use components to your script.
:::

## Example

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnce("o1On");
}

function doBlock() {
  relay.o1On = false;
}
```

The script **turns OFF** the relay output (o1) whenever the output is switched **ON**. It uses a one‑time trigger bound to the o1On event, so the action executes automatically when the relay output becomes active.

### Device

The `Device` object represents a Shelly device in your script. You can obtain a reference to a device using:

```js
var relay = deviceFactory.getDevice("x");
```

:::info
The value **x** must be the Device ID of the specific device you want to access.
For additional details, see the [Device ID](https://docs.sp.infn.dev/snippets/Retrieve%20IDs%20Manually/device-id) page.
:::

Once you have a device reference, you can:

- Access the device’s outputs (for example, o1On).
- Register triggers to respond to device events.

This allows scripts to control the device dynamically and react to changes in its state.

### Initialization

The `Initialization` step sets up one-time triggers for device events.

```js
function init() {
  relay.setTriggerOnce("o1On");
}
```

`setTriggerOnce("o1On")` registers a one-time trigger for the `o1On` event.
When the output **o1** turns **ON**, the script executes the `doBlock()` function (or your designated handler).
The trigger ensures that the script runs **_only once per ON_** event, preventing repeated execution until it is reinitialized.

### Action execution

The `doBlock()` function defines the actions executed when a device event occurs.

```js
function doBlock() {
  relay.o1On = false;
}
```

Assigning `false` to `relay.o1On` turns the output **OFF**.
This function is triggered by the one-time `o1On` event set during initialization.
Using `doBlock()` ensures that device actions are performed only when the specific event occurs, maintaining precise control over automation logic.

---

Find another example [here](https://docs.sp.infn.dev/script-structure/overview#example).

<!-- [script structure](https://docs.sp.infn.dev/Introduction/scripts-practise/#example) -->
<!-- ./scripts-practise.md#basic-scene-script-structure -->

---

## Device Scripts

_Device Scripts run directly on a specific Shelly device. Unlike cloud-based Scene Scripts, they execute locally, providing fast response times and reliable operation even without an internet connection._

_Because they operate on the device itself, they can access only that device’s inputs, outputs, and sensors. This makes them ideal for precise, device-level logic that must react instantly to local events such as button presses, relay state changes, motion detection, or sensor readings._

#### Comparison between Device Script and Scene Script

| **Feature**              | **Device Scripts**          | **Scene Scripts**                      |
| ------------------------ | --------------------------- | -------------------------------------- |
| **_Execution location_** | On the device               | In the cloud                           |
| **_Access to devices_**  | Only the local device       | All active devices in the user profile |
| **_Reaction to events_** | Local device events         | Events from any device                 |
| **_Commands_**           | Only to the local device    | To any device or group                 |
| **_Weather data_**       | Not available               | Available                              |
| **_Sunrise/sunset_**     | Not available               | Available                              |
| **_Global variables_**   | Not available               | Available                              |
| **_Offline operation_**  | Works without internet      | Required cloud connectivity            |
| **_Best for_**           | Fast, device-specific logic | Whole home, multi-device logic         |
