---
sidebar_position: 1
id: overview
title: What is a Trigger?
sidebar_label: Triggers
---

Triggers are the mechanism that allows Shelly devices and Scripts to react automatically to changes in state, sensor readings, or scheduled events. They form the entry point of an automation: once a trigger activates, the associated actions or Script logic are executed.
Triggers enable event‑driven behavior such as responding to device activity, monitoring sensor values, or running logic at specific times.

> ⚠️ **A scene must contain at least one trigger.**
>
> If no triggers are defined, the scene will not run under any circumstances because there is no event or condition capable of initiating it.

---

## Trigger types

There are several trigger types that determine how and when a script is activated. These trigger types differ in how they evaluate device states, conditions, and timing.

#### DeviceTrigger on any change

This trigger activates whenever the monitored device property changes to a new value.
It does not evaluate conditions; it simply reacts to state transitions.

**Typical use cases:**

- Motion detected or motion cleared.
- Door opened or closed.
- Relay switched on or off.

#### DeviceTrigger once with value

This trigger activates once when a specific value or condition becomes true.
It does not fire again until the condition becomes false and then true again.

**Typical use cases:**

- Illuminance rises above a threshold.
- Temperature reaches a specific value.
- A device reports a particular state.

#### DeviceTrigger once with hold off

This trigger includes a hold‑off period.
After firing, it will not activate again until the hold‑off time has passed, even if the condition becomes true again.

**Typical use cases:**

- Preventing rapid re-triggering.
- Avoiding repeated notifications.
- Rate‑limiting automation execution.

#### Repeated DeviceTrigger

This trigger continuously evaluates a condition and fires repeatedly as long as the condition remains true.
It is suitable for scenarios where ongoing monitoring is required.

**Typical use cases:**

- Continuously adjusting lighting based on illuminance.
- Monitoring temperature for active regulation.
- Running logic repeatedly while a sensor value stays above or below a threshold.

---

## Trigger behavior

Triggers determine when a scene or script begins execution. Their behavior depends on the trigger type:

- Event-based triggers (e.g., on any change) activate when a device reports a new state.
- Condition-based triggers (e.g., once with value, repeated) evaluate logical expressions.
- One-time triggers fire only when a condition becomes true.
- Repeated triggers continue firing while a condition remains true.
- Hold-off triggers enforce a minimum time between activations.

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.

---

## Best practices

- Choose the simplest trigger type that matches the automation requirement.
- Use hold-off triggers to prevent excessive firing from rapidly changing sensors.
- Avoid unnecessary repeated triggers to reduce processing load.
- Combine triggers with scene conditions for more precise control.
- Use descriptive device names and property identifiers to maintain clarity in scripts.
