---
sidebar_position: 11
id: parameters
title: Using Parameters
sidebar_label: Parameters
---

**Scene parameters** let you define values that can be edited directly from the UI. They make the automation easier to reuse, read, and maintain. The main idea is that the parameters used in the script should be configurable by the user without touching the code. This keeps the script clean, avoids hard‑coded values, and ensures consistent behavior across the entire automation.

## Scene options

Parameters are especially useful when a scene is created from a **[Template](https://docs.sp.infn.dev/ui/script-editor/parameters/#create-a-scene-with-parameters)**, because all configurable values automatically appear in the UI. This allows users to adjust how the scene behaves without modifying the script. Parameters work the same way whether the scene is created from a template or written manually.

All parameter values appear in a dedicated configuration panel, making the scene easy to customize. See how to **[edit parameters](https://docs.sp.infn.dev/ui/script-editor/parameters/#edit-parameters)**

:::info
When creating a scene using a template, the parameters are **optional**
:::

## Why Parameters are essential

Parameters provide information for all configurable values. Updating a parameter in one place immediately affects the entire Script logic.

**Key benefits include:**

- **Centralized configuration** - All adjustable values are grouped together.
- **Cleaner logic** - Conditions and actions read directly from params.
- **User-friendly editing** - Non‑technical users can modify behavior through the UI without touching the code.
- **Reduced errors** - Avoids mismatched values or forgotten updates in multiple places.

#### Example

This script keeps a room within a comfortable temperature range by controlling the AC automatically. If it gets too cold (below 22°C), the AC turns on, and if it gets too warm (above 25°C), it turns off. It's useful for a bedroom where you want comfort without touching the thermostat.

```js title="air-condition-heating.js" file=../scripts/air-condition-heating.js

```

Each parameter defines a specific behavior or limit that the script relies on. Adjust these values to customize how the script operates.

<img src="/img/script-structure/parameters.png" alt="Parameters in UI" width="400" />

## Best practices

- Group related parameters to make the configuration intuitive.
- Use clear, descriptive names.
- Avoid hard‑coded values - Always reference params where appropriate.
- Document your parameters via comments.

## More examples

- **[Turn on light when motion is detected](https://docs.sp.infn.dev/examples/active-time/motion-detected)**
- **[Air condition heating](https://docs.sp.infn.dev/examples/parameters/air-condition-heating)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Motion and illuminance](https://docs.sp.infn.dev/examples/active-time/example-stove)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/global-variables/washing-machine-monitor)**
- **[Blinds staggered close](https://docs.sp.infn.dev/examples/parameters/blinds-staggered-close)**

:::note
Lights staggered on - removed.
:::

<!-- - **[Lights staggered on](https://docs.sp.infn.dev/examples/parameters/lights-staggered-on)** -->
