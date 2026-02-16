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

```js
var dwSensor = deviceFactory.getDevice("x"); // Pool door

function init() {
  dwSensor.setTriggerOnce("open");
}
```

### How it works

The script retrieves the Pool door sensor device using `deviceFactory.getDevice("x")` and stores it in `dwSensor`. When **init()** runs at startup, it calls `dwSensor.setTriggerOnce("open")`, which registers a one‑time trigger that activates the script the first time the sensor reports an open event. After this single trigger fires, it will not activate again unless re‑initialized.

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  dwSensor.setTriggerOnAnyChange("illuminance");
}
```

### How it works

If your trigger is "Temp > 25°C," and the sensor reports 25.1, then 25.2, then 25.3, the action will fire three times.

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  dwSensor.setTriggerRepeatedTrigger("illuminance > 1.0");
}
```

### How it works

The script obtains the Door Sensor device using `deviceFactory.getDevice("x")` and stores it in `dwSensor`. When **init()** executes at startup, it registers a repeated trigger with `dwSensor.setTriggerRepeatedTrigger("illuminance > 1.0")`. This instructs the system to continually re‑evaluate the script as long as the sensor's illuminance value remains above 1.0. The trigger keeps scheduling evaluations according to its internal repeat logic for as long as the condition stays true.

```js
var device = deviceFactory.getDevice("x"); // Pool Temperature

function init() {
  device.setTriggerWithHoldOff("o1Off", 1);
}
```

### How it works

This configures the script to react whenever the device reports the **o1Off** event, which indicates that Output 1 has turned **OFF**. When such an event occurs, the trigger fires and the script is executed. After firing, a hold‑off period of 1 time unit is applied, during which any additional o1Off events are ignored. This prevents rapid or repeated triggering and ensures the script runs no more than once within the defined hold‑off window.

## setCondition

This refers to the logical requirement you've set (the "IF" statement).

### How it works

It defines the logical rule (a boolean expression) that a trigger will evaluate, e.g. "temperature > 25", "power > 2000", "input == true". By itself it doesn't schedule anything - it is the IF part. The chosen trigger type (Once, Repeatedly, On any change, Hold-off) decides when that condition causes actions to run.

### Best for

Creating clear automation rules, thresholds, and multi-part logic (AND/OR) that you can reuse with different trigger behaviors.
