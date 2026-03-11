---
sidebar_position: 1
id: template-scene
title: Scene Script with a Template
sidebar_label: From Template
---

A **Template Scene Script** is a pre-built automation script generated from a ready-to-use template, allowing you to start with a structured foundation instead of writing everything from scratch.

To start, select a **template** (_e.g., Air condition heating, Motion light, Auto power saver_), and optionally rename the scene to suit your setup. Every template has a short description about the processes it executes.

For more information about the templates, check [here](https://docs.sp.infn.dev/category/templates).

Next, using the interface, **configure** the template by selecting the **room**, assigning the **devices** that will participate in the automation, and defining the required **parameters** for the script logic. Finally, set the **active time schedule** to control when the script is allowed to run. This configuration ensures the script operates only with the specified devices and within the defined time window.

To explain the process, we use the template:

### Air condition heating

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

- Upon initialization, a Template Script natively structures core JavaScript execution (`params`, `init()`, `when()`, `doBlock()`). Users may alter behavior directly inside the code subsequent to UI deployment.
- **Parameters Initialization** - Registers bounding constraints (`maxTemp` and `minTemp`) directly from the user UI declaration.
- **Devices** - `ac` is the air conditioner, and `tempSensor` measures the living room temperature.
- **Initialization (**`init`**)** - Implements strict functional interval execution (`sceneUtils.setActiveTime`) with the active time for the scene and registers repeated triggers for temperature exceeding the min or max thresholds.
- **Condition evaluation (**`when`**)** - Continually validates the boolean statement determining out-of-bounds occurrences.
- **Action (**`doBlock`**)** - Actions executed when `the Condition evaluation` returns **true** (On < Minimum; Off > Maximum).

---

## Scene execution rules and Script generation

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

Template Scene Scripts are valuable because they accelerate setup, reduce configuration errors, and provide a clear, maintainable starting point. They can later be enhanced with additional conditions such as active time scheduling or notifications.
