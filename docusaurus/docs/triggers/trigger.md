---
sidebar_position: 3
id: trigger
title: Difference between Triggers and Conditions
sidebar_label: Triggers and Conditions
---

- `Trigger` is the event that starts the evaluation (WHEN something happens).
- `Condition` is the extra requirements that must be true before actions run (ONLY IF…).

**Trigger use cases:**

- Motion detected.
- Door opened.
- Relay turned on.
- Temperature crosses a threshold.
- Schedule time occurs.

**Condition use cases:**

- Only at night.
- Only if illuminance < 50.
- Only if home mode is ON.
- Only if power > 1000 W.

## How Triggers and Conditions drive automated actions

<img src="/img/triggers-and-conditions/trigger-and-condition.png" alt="How triggers and conditions work" width="600" />

---

#### Pool door opened detection

```js
var dwSensor = deviceFactory.getDevice("x"); // Pool door

function init() {
  dwSensor.setTriggerOnce("open");
}
```

When `init()` runs at startup, it calls `dwSensor.setTriggerOnce("open")`, which registers a one‑time trigger that activates the script the first time the sensor reports an open event. After this single trigger fires, it will not activate again unless re‑initialized.

---

#### Door sensor motion change

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  dwSensor.setTriggerOnAnyChange("motion");
}
```

When `init()` runs at startup, it calls `dwSensor.setTriggerOnAnyChange("motion")`, which registers a trigger that fires whenever the sensor's motion property changes its value. Each change - whether motion becomes detected or stops being detected - causes the automation to be re‑evaluated. The same mechanism can be used for other properties such as open, temperature, or illuminance by passing the corresponding property name.

---

#### Door sensor check illuminance

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  dwSensor.setTriggerRepeatedTrigger("illuminance > 1.0");
}
```

When `init()` executes at startup, it registers a repeated trigger with `dwSensor.setTriggerRepeatedTrigger("illuminance > 1.0")`. This instructs the system to continually re‑evaluate the script as long as the sensor's illuminance value remains above 1.0. The trigger keeps scheduling evaluations according to its internal repeat logic for as long as the condition stays true.

---

#### Pool temperature with timer

```js
var device = deviceFactory.getDevice("x"); // Pool Temperature

function init() {
  device.setTriggerWithHoldOff("o1Off", 1); // 1 minute
}
```

When `init()` runs, it registers this trigger so that each time the o1Off event occurs, the script is executed. After the trigger fires, a timer (hold-off) period of 1 time unit is applied, during which any additional o1Off events are ignored. This prevents rapid or repeated triggering and ensures the script is evaluated no more than once within the defined timer window.

---

#### Power meter check usage (W)

```js
const params = {
  limitW: 2000,
};

var powerMeter = deviceFactory.getDevice("x"); // Power meter

function when() {
  powerMeter.setCondition("power > " + params.limitW);
}
```

It is defined a parameter object containing `limitW = 2000`, which represents a power threshold in watts. It then retrieves the power‑meter device using `deviceFactory.getDevice("x")` and assigns it to powerMeter. As `when()` runs, it calls `powerMeter.setCondition("power > " + params.limitW)`, attempting to register a condition that becomes true when the meter reports power above 2000 W.

---

## Adding triggers

### Script editor

This screen shows the configuration of adding a trigger in the Script editor. You select the device, choose which property to monitor, set a comparison operator, and enter the value that will be used for the condition. In this case, no value is set and the trigger will activate whenever the temperature changes.

<img src="/img/triggers-and-conditions/add-trigger.png" alt="Add trigger in the editor" width="600" />

### Using UI

This screen is used for adding a trigger through the UI. It lets you choose how a device property should be monitored and how to react when the property changes. Additional options allow you to define how the trigger behaves:

- Whether it should fire on any change.
- Only once when the condition becomes true.
- Repeatedly at fixed intervals.

You can also configure how long the condition remains valid (in minutes).

<img src="/img/triggers-and-conditions/add-trigger-ui.png" alt="Add trigger using UI" width="600" />
