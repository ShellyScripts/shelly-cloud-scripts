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

There are several trigger types that determine how and when a script is activated. These trigger types differ in how they evaluate device states, conditions, and timing.

The parameter used in trigger creation functions can be either a property name or a simple comparison expression between a property and a constant.

- If you provide only the property name, the trigger activates whenever that property’s value changes.
- If you provide a comparison expression, the trigger activates only when the condition becomes true.
- Only basic comparison operators are supported: `==`, `!=`, `<`, `>`, `<=`, `>=`.

:::warning
Complex expressions or multiple conditions are **not allowed**.
:::

### Trigger on any change

Every time the value of the selected property changes and the condition remains valid, the script is re-run.

**Typical use cases:**

- Motion detected or motion cleared.
- Door opened or closed.
- Relay switched on or off.

```js
var dwSensor = Shelly.getDevice("x"); // Door Sensor

Shelly.setTriggerOnAnyChange(dwSensor, "temperature < 24");
```

The trigger fires whenever the sensor’s temperature value changes and the new value satisfies the condition. Each change - such as the temperature dropping below 24°C - causes the automation to be re‑evaluated.

### Set Trigger once with value

When it reaches the desired state, the script is triggered.

**Typical use cases:**

- Illuminance rises above a threshold.
- Temperature reaches a specific value.
- A device reports a particular state.

```js
var dwSensor = Shelly.getDevice("x"); // Pool door

Shelly.setTriggerOnce(dwSensor, "open == true");
```

It is used an one‑time trigger that activates the script the first time the sensor reports an open event. After this single trigger fires, it will not activate again unless re‑initialized.

### Trigger with timer (hold off)

When it transitions to the desired state, a timer is started during which the condition must remain valid for the set duration without changing its state

**Typical use cases:**

- Preventing rapid re-triggering.
- Avoiding repeated notifications.
- Rate‑limiting automation execution.

```js
var device = Shelly.getDevice("x"); // Pool Temperature

Shelly.setTriggerWithHoldOff(device, "o1Off", 1); // 1 minute
```

When the **o1Off** event occurs, the script is executed. After the trigger fires, a timer (hold-off) period of 1 time unit is applied, during which any additional o1Off events are ignored. This prevents rapid or repeated triggering and ensures the script is evaluated no more than once within the defined timer window.

### Repeated Trigger

When it reaches the desired state, the script is triggered, and every minute it is checked and triggered again if the condition is still valid.

**Typical use cases:**

- Continuously adjusting lighting based on illuminance.
- Monitoring temperature for active regulation.
- Running logic repeatedly while a sensor value stays above or below a threshold.

```js
var dwSensor = Shelly.getDevice("x"); // Door Sensor

Shelly.setRepeatedTrigger(dwSensor, "illuminance > 1.0");
```

The script is repeatedly evaluated as long as the sensor's illuminance value remains above 1.0. The trigger keeps scheduling evaluations according to its internal repeat logic for as long as the condition stays true.

## Time conditions

These functions evaluate conditions and return true or false. They are used inside conditional logic.

- `checkTimer(minutes)` - Repeats the action every N minutes.
- `checkSchedule("08:00", [1, 2, 3, 4, 5])` - Weekly schedule based on time and selected weekdays.
- `checkDateTime("2026-12-31", "23:59")` - One‑time trigger at a specific date and time.
- `checkSolarCondition({ event: "sunset", direction: "after",  time: "00:05" })` - Triggers based on sunrise or sunset conditions.
- `checkActiveTime({ start: "22:00", duration: "480", days: [1, 2 , 3, 4, 5, 6, 7] })` - It does a real check of the current time against the given window - the day of the week and the time interval. It works anywhere in the script.

## Trigger behavior

Triggers determine when a scene or script begins execution. Their behavior depends on the trigger type:

- Event-based triggers (e.g., on any change) activate when a device reports a new state.
- Condition-based triggers (e.g., once with value, repeated) evaluate logical expressions.
- One-time triggers fire only when a condition becomes true.
- Repeated triggers continue firing while a condition remains true.
- Hold-off triggers enforce a minimum time between activations.

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.

## How Triggers and Conditions drive automated actions

<img src="/img/triggers-and-conditions/trigger-and-condition.png" alt="How triggers and conditions work" width="600" />

## Best practices

- Choose the simplest trigger type that matches the automation requirement.
- Use hold-off triggers to prevent excessive firing from rapidly changing sensors.
- Avoid unnecessary repeated triggers to reduce processing load.
- Combine triggers with scene conditions for more precise control.
- Use descriptive device names and property identifiers to maintain clarity in scripts.

## Adding triggers

This screen shows the configuration of adding a trigger in the Script editor. You select the device, choose which property to monitor, set a comparison operator, and enter the value that will be used for the condition. In this case, no value is set and the trigger will activate whenever the temperature changes.

<img src="/img/device-properties/add-condition.png" alt="Add trigger in the editor" width="600" />

This screen is used for adding a trigger through the UI. It lets you choose how a device property should be monitored and how to react when the property changes. Additional options allow you to define how the trigger behaves:

- Whether it should fire on any change.
- Only once when the condition becomes true.
- Repeatedly at fixed intervals.

You can also configure how long the condition remains valid (in minutes).

<img src="/img/triggers-and-conditions/add-trigger-ui.png" alt="Add trigger using UI" width="600" />
