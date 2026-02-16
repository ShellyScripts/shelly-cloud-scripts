---
sidebar_position: 1
---

# Triggers and conditions

### What is the difference

- `Trigger` is the event that starts the evaluation (WHEN something happens).
- `Condition` is the extra requirements that must be true before actions run (ONLY IF…).

**Examples:**

- motion detected
- door opened
- relay turned on
- temperature crosses a threshold
- schedule time occurs.

**Examples:**

- only at night
- only if illuminance < 50
- only if Home mode is ON
- only if power > 1000 W.

#### How Triggers and Conditions Drive Automated Actions

<img src="/img/triggers-and-conditions/trigger-and-condition.png" alt="How triggers and conditions work" width="600" />

<!-- ![How triggers and conditions work](images/triggers-and-conditions.png) -->

## setTriggerOnce

This is the most common setting. The action triggers only at the exact moment the condition is first met.

### How it works

If you set a trigger for "Power > 50W," the scene fires once when the power jumps from 40W to 60W. It will not fire again as long as the power stays above 50W.

### Reset

To trigger again, the value must first fall below the threshold and then cross it again.

### Best for

Notifications (e.g., "Washing machine finished") or turning on a light when you enter a room.

## setTriggerOnAnyChange

This triggers the action every single time the device sends a new data update, provided the value is within your specified range.

### How it works

If your trigger is "Temp > 25°C," and the sensor reports 25.1, then 25.2, then 25.3, the action will fire three times.

### Best for

Synchronizing devices (e.g., keeping a Dimmer at the same brightness level as another light) or logging data to an external service.

## setRepeatedTrigger

This is a timer-based check. Once the condition is met, Shelly will re-run the action every minute.

### How it works

If "Humidity > 70%" is met, it triggers the action now, then again in 60 seconds, then again in 120 seconds, as long as it stays above 70%.

### Best for

Safety backups or "persistent" states (e.g., sending a reminder every minute if the garage door is still open).

```js
function init() {
  device.setTriggerWithHoldOff("o1Off", 1);
}
```

### How it works

This configures the script to react whenever the device reports the **o1Off** event, which indicates that Output 1 has turned **OFF**. When such an event occurs, the trigger fires and the script is executed. After firing, a hold‑off period of 1 time unit is applied, during which any additional o1Off events are ignored. This prevents rapid or repeated triggering and ensures the script runs no more than once within the defined hold‑off window.

## setCondition

This refers to the logical requirement you've set (the "IF" statement).

### How it works

It defines the logical rule (a boolean expression) that a trigger will evaluate, e.g. "temperature > 25", "power > 2000", "input == true". By itself it doesn’t schedule anything - it is the IF part. The chosen trigger type (Once, Repeatedly, On any change, Hold-off) decides when that condition causes actions to run.

### Best for

Creating clear automation rules, thresholds, and multi-part logic (AND/OR) that you can reuse with different trigger behaviors.
