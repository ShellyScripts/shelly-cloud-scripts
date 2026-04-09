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
- **[Air condition heating](https://docs.sp.infn.dev/examples/parameters/air-condition-heating)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Motion and illuminance](https://docs.sp.infn.dev/examples/active-time/example-stove)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/global-variables/washing-machine-monitor)**
- **[Blinds staggered close](https://docs.sp.infn.dev/examples/parameters/blinds-staggered-close)**
- **[Lights staggered on](https://docs.sp.infn.dev/examples/parameters/lights-staggered-on)**

## Change parameters

See this **[page](https://docs.sp.infn.dev/ui/script-editor/parameters)**.
