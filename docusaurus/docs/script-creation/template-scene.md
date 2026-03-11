---
sidebar_position: 1
id: template-scene
title: Scene Script with a Template
sidebar_label: From Template
---

A **Template Scene Script** is a pre-built automation script generated from a ready-to-use template, allowing you to start with a structured foundation instead of writing everything from scratch.

To start, select a **template** (_e.g., Air condition heating, Motion light, Auto power saver_), and optionally rename the scene to suit your setup. Every template has a short description about the processes it executes.

For more information about the templates, check [here](http://localhost:3000/category/templates).

Next, using the interface, **configure** the template by selecting the **room**, assigning the **devices** that will participate in the automation, and defining the required **parameters** for the script logic. Finally, set the **active time schedule** to control when the script is allowed to run. This configuration ensures the script operates only with the specified devices and within the defined time window.

---

To explain the process, we use the template - **Air condition heating**.

| **Option**       | **Description**                                                              |
| ---------------- | ---------------------------------------------------------------------------- |
| **_Rooms_**      | Organize your scripts by location or functional area.                        |
| **_Devices_**    | Shelly devices included in the scene that the script can control or monitor. |
| **_Parameters_** | Input values that configure the script’s behavior (template-dependent).      |

:::info
Scenes are allowed to be executed in specific intervals:

- **Day(s) of the week** (Monday - Sunday).
- **Time interval:**
  - Start time - (00:00 - 23:59).
  - End time - (00:00 - 23:59).

:::

> **⚠️ At least 1 day must be selected.**

Once you confirm the setup, a new Scene Script is generated with a [script structure](https://docs.sp.infn.dev/script-structure/overview#example) where the **parameters** section, **init()**, **when()**, and **doBlock()** are already defined.

<!-- https://docs.sp.infn.dev/Introduction/scene/#creating-scenes -->
<!-- /docs/introduction/scripts-practise.md#example -->

> - _You can adjust their behavior and logic later._
> - _The script can also be extended by adding additional devices or custom logic._

---

### Example

_This Scene Script automatically controls an air conditioner based on temperature readings from a sensor._

```js
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Air conditioner
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    tempSensor.temperature < params.minTemp ||
    tempSensor.temperature > params.maxTemp
  );
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

---

This script provides a simple, automated climate control workflow that runs continuously while the scene is active.

---

**Parameters** - (maxTemp and minTemp) define the target temperature range.

**Devices** - `ac` is the air conditioner, and `tempSensor` measures the living room temperature.

- `init()` sets the active time for the scene and registers repeated triggers for temperature exceeding the min or max thresholds.

- `when()` checks if the current temperature is outside the defined range.

- `doBlock()` turns the air conditioner **ON** if the temperature falls below `minTemp` or **OFF** if it rises above `maxTemp`.

---

Template Scene Scripts are valuable because they accelerate setup, reduce configuration errors, and provide a clear, maintainable starting point. They can later be enhanced with additional conditions such as active time scheduling or notifications.

---

You press the **JS** button in the menu. A dialog opens and you choose the template you want.

<img src="/img/script-creation/open-template-scene-modal.png" alt="Open template scene modal" width="600" />

<img src="/img/script-creation/add-template-scene.png" alt="Add template scene modal" width="600" />

Then you select a room, devices and parameters which are optional.

<img src="/img/script-creation/template-scene-parts.png" alt="Template scene parts" width="600" />

Finally, you choose the time interval in which the scene will be executed.

<img src="/img/script-creation/time-interval.png" alt="Time interval" width="600" />
