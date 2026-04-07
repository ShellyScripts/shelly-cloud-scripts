---
sidebar_position: 3
id: handlers
title: What is a Handler?
sidebar_label: Trigger Handlers
---

A handler is a named JavaScript function that runs when a trigger activates. Handlers help with organizing the automation logic into separate blocks.

:::note
If the script has no trigger handler, the whole script will run when the trigger activates. Only trigger event handlers run separately from the main script.
:::

## Why Handlers are used

**They are used for the following reasons:**

- Combine several different automations inside one script.
- Keep logic separated and easier to understand.
- Reuse the same function for multiple triggers.
- Build more advanced logic without repeating code.

Handlers are especially useful when a script contains multiple triggers, multiple devices, or more complex conditions.

- For simple automations, handlers can be skipped.
- For more advanced scripts, handlers make the structure cleaner and easier to maintain.

## Examples

**1. Trigger on any change**

This script turns on the light whenever the motion sensor’s illuminance value changes and becomes lower than 50. The trigger reacts to every illuminance update, and the action runs each time the condition is valid.

```js title="handler-on-any-change.js" file=../scripts/handler-on-any-change.js

```

**2. Trigger once**

This script triggers once when the main door becomes closed. When the condition is met, the alarm is enabled.

```js title="handler-trigger-once.js" file=../scripts/handler-trigger-once.js

```

**3. Trigger with hold‑off**

This script turns on the ac only if the temperature stays above 25°C for 10 seconds without dropping.

<!-- prettier-ignore-start -->

```js title="handler-hold-off.js" file=../scripts/handler-hold-off.js

```

<!-- prettier-ignore-end -->

**4. Repeated trigger**

This script checks the power consumption and sends an alert whenever it goes above 3000 W. As long as the condition stays true, the script will run again every minute and keep sending alerts.

```js title="handler-repeated.js" file=../scripts/handler-repeated.js

```

**5. Many triggers**

This script turns on the lights when motion is detected. It also checks the temperature repeatedly, and if it stays above 27°C, it turns on the AC.

```js title="handler-many-triggers.js" file=../scripts/handler-many-triggers.js

```

## How Handlers work

- They must be named functions.
- They do not accept arguments.
- They can access devices, variables, and state directly.

A handler is a function that the trigger calls when it fires.

## Best practices

- Use descriptive handler names (e.g., handleDoorClosed, handleHighTemp).
- Keep handler logic short.
- Avoid complex conditions inside handlers.
- Use handlers consistently across all scripts.

## Anonymous functions

Anonymous functions are functions without a name. They are defined inline and used directly where they are needed - most commonly inside triggers. Instead of declaring a separate function and referencing it, you write the function body directly in place.

Anonymous functions are useful when the logic is short, used only once, and does not need to be reused elsewhere in the script. They help keep the code compact and make the trigger’s behavior easy to read.

## Example

<!-- prettier-ignore-start -->

```js
Shelly.setTriggerOnce(motionSensor, "motion", () => lights.on = true);
```

<!-- prettier-ignore-end -->

The trigger runs the function whenever the sensor value changes, and the function contains the logic that turns on the lights when motion is detected.

## More examples

- **[Motion triggered lights and door alert](https://docs.sp.infn.dev/examples/multiple-triggers/motion‑triggered-lights-door-alert)**
- **[Handle temperature](https://docs.sp.infn.dev/examples/multiple-triggers/handle-temperature)**
- **[Automatically control AC](https://docs.sp.infn.dev/examples/virtual-devices/ac-temp-home-mode)**
- **[Coffee on motion & temp](https://docs.sp.infn.dev/examples/combined-automations/coffee-on-motion-temp)**
- **[Device Group light on motion](https://docs.sp.infn.dev/examples/groups/group-light-on-motion)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Combined home automation](https://docs.sp.infn.dev/examples/multiple-triggers/combined-home-automation)**
- **[Air condition heating](https://docs.sp.infn.dev/examples/active-time/air-condition)**
