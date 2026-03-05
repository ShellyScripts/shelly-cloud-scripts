---
sidebar_position: 3
id: trigger
title: Triggers and conditions
sidebar_label: Triggers
---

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
  dwSensor.setTriggerOnAnyChange("motion");
}
```

### How it works

The script retrieves the Door Sensor device using `deviceFactory.getDevice("x")` and assigns it to `dwSensor`. When **init()** runs at startup, it calls `dwSensor.setTriggerOnAnyChange("motion")`, which registers a trigger that fires whenever the sensor's motion property changes its value. Each change — whether motion becomes detected or stops being detected — causes the automation to be re‑evaluated. The same mechanism can be used for other properties such as open, temperature, or illuminance by passing the corresponding property name.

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

The script configures the device to react whenever it reports the **o1Off** event, which indicates that Output 1 has turned **OFF**. When **init()** runs, it registers this trigger so that each time the o1Off event occurs, the script is executed. After the trigger fires, a hold‑off period of 1 time unit is applied, during which any additional o1Off events are ignored. This prevents rapid or repeated triggering and ensures the script is evaluated no more than once within the defined hold‑off window.

```js
const params = {
  limitW: 2000,
};
var powerMeter = deviceFactory.getDevice("x"); // Power meter

function when() {
  powerMeter.setCondition("power > " + params.limitW);
}
```

### How it works

The script defines a parameter object containing `limitW = 2000`, which represents a power threshold in watts. It then retrieves the power‑meter device using `deviceFactory.getDevice("x")` and assigns it to powerMeter. As **when()** runs, it calls `powerMeter.setCondition("power > " + params.limitW)`, attempting to register a condition that becomes true when the meter reports power above 2000 W.
