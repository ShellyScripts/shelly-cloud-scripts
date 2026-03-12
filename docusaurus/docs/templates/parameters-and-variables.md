---
sidebar_position: 2
id: parameters-and-variables
title: Using Parameters and Variables
sidebar_label: Parameters and Variables
---

**Scene parameters** and **Script variables** form the foundation of configurable and reusable automation logic. They allow you to centralize user‑editable values, improve readability, and maintain consistent behavior across the entire script.

## Scene options

Parameters are optional, but they become especially valuable when a scene is created from a **Template**. In these cases, all configurable values are automatically exposed in the UI, allowing users to adjust behavior without modifying the script.
Parameters are designed to support users who prefer not to edit code directly. All values appear in a dedicated configuration panel, making the scene easy to customize even for non‑technical users.

:::info
When creating a scene using a template, the parameters are **optional**, but the variables are **mandatory**. The variables must be defined at the beginning so they can be used throughout the script.
:::

<img src="/img/script-structure/template-scene-parameters.png" alt="Template scene - change parameters in UI" width="600" />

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

---

## Why Parameters are essential

Parameters provide information for all configurable values. Updating a parameter in one place immediately affects the entire Script logic.

**Key benefits include:**

- **Centralized configuration** - All adjustable values are grouped together.
- **Cleaner logic** - Conditions inside `when()` and actions inside `doBlock()` read directly from params.
- **User-friendly editing** - Non‑technical users can modify behavior through the UI without touching the code.
- **Reduced errors** - Avoids mismatched values or forgotten updates in multiple places.

---

## Understanding Script Variables

In addition to parameters, Scripts often rely on variables to store temporary or persistent values. Variables help maintain state, improve clarity, and reduce duplication.

**Common uses of variables include:**

- **Readability** - Descriptive names make the script easier to understand.
- **Reuse** - Store device IDs, thresholds, or computed values once and reference them multiple times.
- **State tracking** - Remember information such as the last measured temperature, whether a sensor is armed, or when the scene last executed.
- **Flexibility** - Changing a single variable can update the behavior of multiple logic blocks.

Variables can be defined at the top of the script or inside specific logic sections, depending on whether they need to persist across executions.

---

## Combining Parameters and Variables

Parameters define what can be configured, while variables define how the script behaves at runtime.

**A typical workflow looks like this:**

> ⚠️ **The example below is based on a scene originally created through the Shelly Smart Control UI.**
>
> After configuring the scene visually, it was converted into a script, which is why the parameters and logic appear in this structured form.

_The user adjusts values in the UI (for example, temperature thresholds). The script reads these values from `params`. Variables store intermediate results or state. The logic inside `when()` and `doBlock()` uses both **parameters** and **variables** to determine actions.
This separation ensures that the script remains both powerful and easy to maintain._

---

## Best practices

- Group related parameters to make the configuration intuitive.
- Use clear, descriptive names.
- Avoid hard‑coded values - Always reference params where appropriate.
- Document your parameters via comments.
- Keep variable scope minimal - Define variables only where they are needed.

---

## Example

<!-- prettier-ignore-start -->

```js
// Generated Parameters
const params = {
  carChargedNotification: "Car is fully charged",
  carChargingNotification: "Car is currently charging",
  lowDuration: 10.0,
  highThreshold: 1000.0,
  lowThreshold: 100.0,
};

var powerMeter = deviceFactory.getDevice("x"); // Emeter

function init() {
  powerMeter.setRepeatedTrigger("powerConsumption < " + params.lowThreshold);
  powerMeter.setRepeatedTrigger("powerConsumption > " + params.highThreshold);
}

function when() {
  return powerMeter.powerConsumption < params.lowThreshold ||
         powerMeter.powerConsumption > params.highThreshold;
}

function doBlock() {
  if (powerMeter.powerConsumption < params.lowThreshold) {
    sceneUtils.sendPhoneStandardNotification(params.carChargingNotification);
  } else if (powerMeter.powerConsumption > params.highThreshold) {
    sceneUtils.sendPhoneStandardNotification(params.carChargedNotification);
  }
}
```

<!-- prettier-ignore-end -->

The script automatically sends notifications based on car charging status using **power meter**. If consumption is below 100 W for 10 minutes - send notification that car started charging. If consumption rises above set consumption - send notification that car is fully charged.

- `params` - Define the messages and thresholds:
  - **lowThreshold (100 W)** - Treated as "car is charging".
  - **highThreshold (1000 W)** - Treated as "car fully charged".
  - Notification texts are reused via `params.carChargingNotification` and `params.carChargedNotification`.
- `init()` - Registers two repeated triggers, so the script is re-evaluated whenever consumption is below/above the thresholds.
- `when()` - Becomes **true** if power is outside the normal band (below low OR above high).
- `doBlock()` - Decides which notification to send based on which threshold is currently met.
