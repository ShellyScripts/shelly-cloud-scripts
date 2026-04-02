---
sidebar_position: 4
id: anonymous-functions
title: Using anonymous functions
sidebar_label: Anonymous functions
---

Anonymous functions are functions without a name. They are defined inline and used directly where they are needed - most commonly inside triggers. Instead of declaring a separate function and referencing it, you write the function body directly in place.

Anonymous functions are useful when the logic is short, used only once, and does not need to be reused elsewhere in the script. They help keep the code compact and make the trigger’s behavior easy to read.

## Example

```js
Shelly.setTriggerOnAnyChange(motionSensor, "motion", function () {
  if (motionSensor.motion) {
    lights.on = true;
  }
});
```

This example shows how a named function can be passed to a trigger instead of using an anonymous function. The trigger runs the function whenever the sensor value changes, and the function contains the logic that turns on the lights when motion is detected.

## More examples

- **[Motion triggered lights and door alert](https://docs.sp.infn.dev/examples/multiple-triggers/motion‑triggered-lights-door-alert)**
- **[Handle temperature](https://docs.sp.infn.dev/examples/multiple-triggers/handle-temperature)**
