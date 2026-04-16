---
sidebar_position: 1
id: overview
title: Triggers
sidebar_label: Triggers
---

Every Shelly device reports its state changes to the Cloud whenever one of its properties is updated. Triggers listen for these incoming property updates and determine whether an automation should start. When a trigger condition is met, the scene or script is executed immediately based on the new device state.

Triggers are the mechanism that allows Shelly devices and scripts to react automatically to changes in state, sensor readings, or scheduled events. They form the entry point of an automation: once a trigger activates, the associated actions or script logic are executed.
Triggers enable event‑driven behavior such as responding to device activity, monitoring sensor values, or running logic at specific times.

:::warning
A scene needs at least **one trigger**. If no trigger is set, the scene will never run because nothing can start it.
:::

### Example

This script turns on the light whenever the motion sensor’s illuminance value changes and becomes lower than 50. The trigger reacts to every illuminance update, and the action runs each time the condition is valid.

```js title="handler-on-any-change.js" file=../scripts/handler-on-any-change.js

```

## Trigger behavior

Triggers determine when a scene or script begins execution. Their behavior depends on the trigger type:

- Event-based triggers (e.g., on any change) activate when a device reports a new state.
- Condition-based triggers (e.g., once with value, repeated) evaluate logical expressions.
- One-time triggers fire only when a condition becomes true.
- Repeated triggers continue firing while a condition remains true.
- Hold-off triggers enforce a minimum time between activations.

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.

## Handlers

A handler is a JavaScript function that runs when a trigger activates. Handlers help with organizing the automation logic into separate blocks.

### Why Handlers are used

**They are used for the following reasons:**

- Combine several different automations inside one script.
- Keep logic separated and easier to understand.
- Reuse the same function for multiple triggers.
- Build more advanced logic without repeating code.
- Add conditions that does not trigger, but only check device states, time conditions, etc.

Handlers are especially useful when a script contains multiple triggers or multiple devices.

- For simple automations, handlers can be skipped.
- For more advanced scripts, handlers make the structure cleaner and easier to maintain.

### How Handlers work

- They must be named functions.
- They do not accept arguments.
- They can access devices, variables, and state directly.

A handler is a function that the trigger calls when it fires.

#### Example

This script turns on the lights when motion is detected. It also checks the temperature repeatedly, and if it stays above 27°C, it turns on the AC.

```js title="handler-many-triggers.js" file=../scripts/handler-many-triggers.js

```

#### Best practices

- Use descriptive handler names (e.g., handleDoorClosed, handleHighTemp).
- Keep handler logic short.
- Avoid complex conditions inside handlers.
- Use handlers consistently across all scripts.

### Anonymous functions

Anonymous functions are functions without a name. They are defined inline and used directly where they are needed - most commonly inside triggers. Instead of declaring a separate function and referencing it, you write the function body directly in place.

Anonymous functions are useful when the logic is short, used only once, and does not need to be reused elsewhere in the script. They help keep the code compact and make the trigger’s behavior easy to read.

#### Example

The trigger runs the function whenever the sensor value changes, and the function contains the logic that turns on the lights when motion is detected.

<!-- prettier-ignore-start -->

```js title="anonymous-short-syntax.js" file=../scripts/anonymous-short-syntax.js

```

<!-- prettier-ignore-end -->

When the main door is opens, the function sends a notification.

```js title="anonymous-long-syntax.js" file=../scripts/anonymous-long-syntax.js

```

## Best practices

- Choose the simplest trigger type that matches the automation requirement.
- Use hold-off triggers to prevent excessive firing from rapidly changing sensors.
- Avoid unnecessary repeated triggers to reduce processing load.
- Use descriptive device names and property identifiers to maintain clarity in scripts.

## More examples

**The following triggers are used in the examples below:**

`setTriggerOnce` - When it reaches the desired state, the script is triggered.

`setTriggerOnAnyChange` - Every time the value of the selected property changes and the condition remains valid, the script is re-run.

`setTriggerWithHoldOff` - When it transitions to the desired state, a timer is started during which the condition must remain valid for the set duration without changing its state.

`setRepeatedTrigger` - When it reaches the desired state, the script is triggered, and every minute it is checked and triggered again if the condition is still valid.

- **[Motion triggered lights and door alert](https://docs.sp.infn.dev/examples/multiple-triggers/motion‑triggered-lights-door-alert)**
- **[Handle temperature](https://docs.sp.infn.dev/examples/multiple-triggers/handle-temperature)**
- **[Automatically control AC](https://docs.sp.infn.dev/examples/virtual-devices/ac-temp-home-mode)**
- **[Coffee on motion & temp](https://docs.sp.infn.dev/examples/combined-automations/coffee-on-motion-temp)**
- **[Device Group light on motion](https://docs.sp.infn.dev/examples/groups/motion-activated-lights-dark)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Combined home automation](https://docs.sp.infn.dev/examples/multiple-triggers/combined-home-automation)**
- **[Air condition heating](https://docs.sp.infn.dev/examples/parameters/air-condition-heating)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#triggers)**.
