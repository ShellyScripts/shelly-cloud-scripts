---
sidebar_position: 1
id: overview
title: What is a Trigger?
sidebar_label: Triggers
---

Every Shelly device reports its state changes to the Cloud whenever one of its properties is updated. Triggers listen for these incoming property updates and determine whether an automation should start. When a trigger condition is met, the scene or script is executed immediately based on the new device state.

Triggers are the mechanism that allows Shelly devices and scripts to react automatically to changes in state, sensor readings, or scheduled events. They form the entry point of an automation: once a trigger activates, the associated actions or script logic are executed.
Triggers enable event‑driven behavior such as responding to device activity, monitoring sensor values, or running logic at specific times.

:::warning
A scene needs at least **one trigger**. If no trigger is set, the scene will never run because nothing can start it.
:::

## Trigger types

There are several trigger types that determine how and when a script is activated. These trigger types differ in how they evaluate device states and timing.

The parameter used in trigger creation functions can be either a property name or a simple comparison expression between a property and a constant.

- If you provide only the property name, the trigger activates whenever that property’s value changes.
- If you provide a comparison expression, the trigger activates only when the condition becomes true.
- Only basic comparison operators are supported: `==`, `!=`, `<`, `>`, `<=`, `>=`.

### Trigger on any change

`setTriggerOnAnyChange(device, condition, handler)` - Every time the value of the selected property changes and the condition remains valid, the script is re-run.

This script turns on the light whenever the motion sensor’s illuminance value changes and becomes lower than 50. The trigger reacts to every illuminance update, and the action runs each time the condition is valid.

```js title="handler-on-any-change.js" file=../scripts/handler-on-any-change.js

```

**Typical use cases:**

- Illuminance rises above a threshold.
- The temperature is within a certain range.
- A device reports a particular state.

### Set Trigger once with value

`setTriggerOnce(device, condition, handler)` - When it reaches the desired state, the script is triggered.

This script triggers once when the main door becomes closed. When the condition is met, the alarm is enabled.

```js title="handler-trigger-once.js" file=../scripts/handler-trigger-once.js

```

**Typical use cases:**

- Motion detected or motion cleared.
- Door opened or closed.
- Relay switched on or off.

### Trigger with timer (hold off)

`setTriggerWithHoldOff(device, condition, holdOff, handler)` - When it transitions to the desired state, a timer is started during which the condition must remain valid for the set duration without changing its state

This script turns on the ac only if the temperature stays above 25°C for 10 seconds without dropping.

<!-- prettier-ignore-start -->

```js title="handler-hold-off.js" file=../scripts/handler-hold-off.js

```

<!-- prettier-ignore-end -->

**Typical use cases:**

- Preventing rapid re-triggering.
- Avoiding repeated notifications.
- Rate‑limiting automation execution.

### Repeated Trigger

When it reaches the desired state, the script is triggered, and every minute it is checked and triggered again if the condition is still valid.

This script checks the power consumption and sends an alert whenever it goes above 3000 W. As long as the condition stays true, the script will run again every minute and keep sending alerts.

```js title="handler-repeated.js" file=../scripts/handler-repeated.js

```

**Typical use cases:**

- Continuously adjusting lighting based on illuminance.
- Monitoring temperature for active regulation.
- Running logic repeatedly while a sensor value stays above or below a threshold.

## Time Triggers

### Timer Trigger

`setTimerTrigger(minutes, handler)` - Repeats the action every N minutes.

This script sets a repeating timer that runs every 60 minutes. Each time the timer triggers, it turns the kitchen light off by setting its power state to false.

<!-- prettier-ignore-start -->

```js title="timer-trigger.js" file=../scripts/timer-trigger.js

```

<!-- prettier-ignore-end -->

### Schedule Trigger

`setScheduleTrigger(minutes, days, handler)` - Weekly schedule based on time and selected weekdays.

Turns on the coffee machine at 7 AM. The script is active from Monday to Friday.

<!-- prettier-ignore-start -->

```js title="schedule-trigger.js" file=../scripts/schedule-trigger.js

```

<!-- prettier-ignore-end -->

### DateTime Trigger

`setDateTimeTrigger(date, hour)` - One‑time trigger at a specific date and time. Where date is in format: "YYYY-MM-DD".

Here are used parameters for the date and the hour. The trigger executes the actions only on this specific date. The TV and computer turn off and the user receives a notification that the devices are turned off.

<!-- prettier-ignore-start -->

```js title="date-time-trigger.js" file=../scripts/date-time-trigger.js

```

<!-- prettier-ignore-end -->

### Solar Trigger

`setSolarTrigger(event, direction, time)` - Triggers based on sunrise or sunset conditions. Where the event is **sunrise** or **sunset** and the direction is **before** or **after**.

At 06:35 before sunrise, the handler activates and opens the blind by setting its state to **open = true**.

<!-- prettier-ignore-start -->

```js title="solar-trigger.js" file=../scripts/solar-trigger.js

```

<!-- prettier-ignore-end -->

## Trigger behavior

Triggers determine when a scene or script begins execution. Their behavior depends on the trigger type:

- Event-based triggers (e.g., on any change) activate when a device reports a new state.
- Condition-based triggers (e.g., once with value, repeated) evaluate logical expressions.
- One-time triggers fire only when a condition becomes true.
- Repeated triggers continue firing while a condition remains true.
- Hold-off triggers enforce a minimum time between activations.

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.

## Handlers

A handler is a named JavaScript function that runs when a trigger activates. Handlers help with organizing the automation logic into separate blocks.

### Why Handlers are used

**They are used for the following reasons:**

- Combine several different automations inside one script.
- Keep logic separated and easier to understand.
- Reuse the same function for multiple triggers.
- Build more advanced logic without repeating code.

Handlers are especially useful when a script contains multiple triggers, multiple devices, or more complex conditions.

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

```js
var motionSensor = Shelly.getDevice("x");
var light = Shelly.getDevice("y");

Shelly.setTriggerOnce(motionSensor, "motion", () => light.on = true);
```

<!-- prettier-ignore-end -->

```js
var mainDoor = Shelly.getDevice("x");

Shelly.setTriggerOnce(mainDoor, "open == true", () => {
  Shelly.sendPhoneAlertNotification("Door opened");
});
```

## Best practices

- Choose the simplest trigger type that matches the automation requirement.
- Use hold-off triggers to prevent excessive firing from rapidly changing sensors.
- Avoid unnecessary repeated triggers to reduce processing load.
- Use descriptive device names and property identifiers to maintain clarity in scripts.

## More examples

- **[Motion triggered lights and door alert](https://docs.sp.infn.dev/examples/multiple-triggers/motion‑triggered-lights-door-alert)**
- **[Handle temperature](https://docs.sp.infn.dev/examples/multiple-triggers/handle-temperature)**
- **[Automatically control AC](https://docs.sp.infn.dev/examples/virtual-devices/ac-temp-home-mode)**
- **[Coffee on motion & temp](https://docs.sp.infn.dev/examples/combined-automations/coffee-on-motion-temp)**
- **[Device Group light on motion](https://docs.sp.infn.dev/examples/groups/group-light-on-motion)**
- **[Car charge status](https://docs.sp.infn.dev/examples/notifications/car-charge-status)**
- **[Combined home automation](https://docs.sp.infn.dev/examples/multiple-triggers/combined-home-automation)**
- **[Air condition heating](https://docs.sp.infn.dev/examples/active-time/air-condition)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#triggers)**.
