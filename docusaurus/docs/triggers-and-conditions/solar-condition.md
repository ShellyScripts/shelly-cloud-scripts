---
sidebar_position: 3
---

# Solar condition

Adds a condition that can be used to decide when an action should run. Example - only when there is solar surplus / production is high (run boiler/heater only on surplus)

This is a sun event-based trigger using your location.

> ⚠️ Solar condition is a premium feature

## Fields

- `Event` - what solar moment triggers it (sunrise or sunset)
- `Direction` - wheter it is _before_ or _after_ a given position of the sun
- `Time` - an offset from the event

This event is added to the _init_ block with its parameters

## Dimming Lights Out - Sunset

```js
var rgbLight = deviceFactory.getDevice("x"); // Color Light

function when() {
  return sceneUtils.checkSolarCondition({
    event: "sunset",
    direction: "after",
    time: "00:05",
  });
}

function doBlock() {
  rgbLight.brightness = 100.0;
  rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
  rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
}
```

### Summary

This script turns on a color light shortly after sunset and then gradually reduces its brightness over time. It uses a solar‑based condition to detect when sunset has passed, increases the brightness to full, dims it after a set period, and finally turns the light off later in the evening.

### How it works

#### when()

- Uses a solar‑based condition to determine when the scene should run

```js
function when() {
  return sceneUtils.checkSolarCondition({
    event: "sunset",
    direction: "after",
    time: "00:05",
  });
}
```

- returns **true** five minutes after sunset
- Once this condition is met, the script proceeds to execute **doBlock()**

#### doBlock

```js
function doBlock() {
  rgbLight.brightness = 100.0;
  rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
  rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
}
```

- Immediately sets the RGB light brightness to 100%

```js
rgbLight.brightness = 100.0;
```

- Schedules a dimming action that reduces brightness to 50% after 210 minutes.

```js
rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
```

- Schedules the light to turn OFF. This turns the light off after 360 minutes.

```js
rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
```

The result is a smooth evening lighting routine:

- full brightness after sunset
- gradual dimming
- automatic shutdown later at night.
