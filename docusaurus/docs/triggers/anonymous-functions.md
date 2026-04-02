---
sidebar_position: 4
id: anonymous-functions
title: Using anonymous functions
sidebar_label: Anonymous functions
---

Anonymous functions are functions without a name. They are defined inline and used directly where they are needed - most commonly inside triggers. Instead of declaring a separate function and referencing it, you write the function body directly in place.

Anonymous functions are useful when the logic is short, used only once, and does not need to be reused elsewhere in the script. They help keep the code compact and make the trigger’s behavior easy to read.

## Examples

```js
Shelly.setTriggerOnAnyChange(motionSensor, "motion", () => {
  if (motionSensor.motion) {
    lights.on = true;
  } else {
    lights.off = true;
  }
});

Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", () => {
  ac.on = true;
});

Shelly.setTriggerWithHoldOff(door, "open == true", 30, () => {
  Shelly.sendPhoneAlertNotification("Door opened at night");
  lights.on = true;
});

Shelly.setTriggerOnce(mainDoor, "closed == true", () => {
  lights.off = false;
  ac.off = true;
  coffeeMachine.off = true;
});
```

Each trigger defines its behavior inline, making the logic easy to read. The functions react to sensor changes, temperature thresholds, door events, and one‑time conditions, all without declaring separate named functions.

```js
Shelly.setTriggerOnAnyChange(motionSensor, "motion", function () {
  if (motionSensor.motion) {
    lights.on = true;
  }
});
```

This example shows how a named function can be passed to a trigger instead of using an anonymous function. The trigger runs the function whenever the sensor value changes, and the function contains the logic that turns on the lights when motion is detected.

```js
function handleTemperature() {
  ac.on = true;
}

Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);

Shelly.setTriggerOnAnyChange(motionSensor, "motion", () => {
  lights.on = true;
});
```

The script uses both named and anonymous functions inside triggers. The `handleTemperature` function is defined separately and reused in a repeated trigger, while the motion trigger uses an inline anonymous function for simple logic. This approach keeps reusable logic organized and easy to read.
