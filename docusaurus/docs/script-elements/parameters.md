---
sidebar_position: 11
id: parameters
title: Using Parameters
sidebar_label: Parameters
---

Scene **parameters** are used for configurable and reusable automation logic. They allow you to centralize user‑editable values, improve readability, and maintain consistent behavior across the entire script.

## Scene options

Parameters are optional, but they become especially valuable when a scene is created from a **Template**. In these cases, all configurable values are automatically exposed in the UI, allowing users to adjust behavior without modifying the script.
Parameters are designed to support users who prefer not to edit code directly. All values appear in a dedicated configuration panel, making the scene easy to customize even for non‑technical users.

:::info
When creating a scene using a template, the parameters are **optional**
:::

Here is an **[example](https://docs.sp.infn.dev/examples/parameters/car-charge-status)** with using parameters.

## Why Parameters are essential

Parameters provide information for all configurable values. Updating a parameter in one place immediately affects the entire Script logic.

**Key benefits include:**

- **Centralized configuration** - All adjustable values are grouped together.
- **Cleaner logic** - Conditions and actions read directly from params.
- **User-friendly editing** - Non‑technical users can modify behavior through the UI without touching the code.
- **Reduced errors** - Avoids mismatched values or forgotten updates in multiple places.

#### Example

```js
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

Each parameter defines a specific behavior or limit that the script relies on. Adjust these values to customize how the script operates.

## Best practices

- Group related parameters to make the configuration intuitive.
- Use clear, descriptive names.
- Avoid hard‑coded values - Always reference params where appropriate.
- Document your parameters via comments.

## More examples

- **[Turn on light when motion is detected](https://docs.sp.infn.dev/examples/active-time/motion-detected)**
- **[Air condition heating](https://docs.sp.infn.dev/examples/parameters/air-condition)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Motion and illuminance](https://docs.sp.infn.dev/examples/active-time/example-stove)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/parameters/washing-machine-monitor)**
- **[Blinds staggered close](https://docs.sp.infn.dev/examples/parameters/blinds-staggered-close)**
- **[Lights staggered on](https://docs.sp.infn.dev/examples/parameters/lights-staggered-on)**

## Change parameters

The **Parameters section** allows to define the temperature thresholds that control the behavior of the automated heating scene. These values determine when the air conditioner should turn on or off based on the measured room temperature.

**minTemp**

- Defines the minimum temperature threshold.
- When the room temperature drops below this value, the heating will turn on automatically.

**maxTemp**

- Defines the maximum temperature threshold.
- When the room temperature rises above this value, the heating will turn off automatically.

<img src="/img/script-creation/template-scene-parts.png" alt="Template scene - change parameters in UI" width="600" />

Once the scene has been created, its parameters can be modified directly from the UI. To edit an existing scene, the user can click the **pencil icon** associated with that scene. This action opens an editing window where all configurable parameters can be adjusted.

<img src="/img/script-structure/edit-parameters.png" alt="Edit scene parameters" width="500" />

After making the changes, the user can save the updated configuration, and the scene will immediately operate according to the new settings.

<img src="/img/script-structure/parameters-editor.png" alt="Parameters editor" width="600" />

Global variables' values can also be changed through the settings.

<img src="/img/script-structure/edit-global-variables.png" alt="Global variables editor" width="400" />
