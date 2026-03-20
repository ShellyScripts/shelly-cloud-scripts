---
sidebar_position: 3
---

# Solar Condition

A Solar Condition is a time-based Scene Condition that becomes true relative to the local sunrise or sunset for the home’s configured location. It triggers before or after the selected event by a specified offset (e.g., “10 min before sunrise”).

:::note
Solar Condition is a **premium feature**.

It is a sun event-based trigger using your location.
:::

---

## Fields

- `Event` - What solar moment triggers it (sunrise or sunset).
- `Direction` - Wheter it is _before_ or _after_ a given position of the sun.
- `Time` - An offset from the event.

This event is added to the _init_ block with its parameters

---

## Example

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

This Script turns on a color light shortly after sunset and then gradually reduces its brightness over time. It uses a solar‑based condition to detect when sunset has passed, increases the brightness to full, dims it after a set period, and finally turns the light off later in the evening.

#### Condition evaluation

- Uses a solar‑based condition to determine when the scene should run.

```js
function when() {
  return sceneUtils.checkSolarCondition({
    event: "sunset",
    direction: "after",
    time: "00:05",
  });
}
```

- Returns **true** five minutes after sunset.
- Once this condition is met, the script proceeds to execute `doBlock()`.

#### Actions

```js
function doBlock() {
  rgbLight.brightness = 100.0;
  rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
  rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
}
```

Immediately sets the RGB light brightness to 100%.

```js
rgbLight.brightness = 100.0;
```

Schedules a dimming action that reduces brightness to 50% after 210 minutes.

```js
rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
```

Schedules the light to turn OFF. This turns the light off after 360 minutes.

```js
rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
```

The result is a smooth evening lighting routine:

- Full brightness after sunset.
- Gradual dimming.
- Automatic shutdown later at night.

---

You select **Snippets**, after than **Condition**. When the dialog appers you select the **Sunrise/Sunset** tab. You can choose between sunrise or sunset, specify whether the trigger occurs before or after the event, and set a time offset.

<img src="/img/conditions/script-page-add-solar-condition.png" alt="Script page add solar condition" width="600" />
