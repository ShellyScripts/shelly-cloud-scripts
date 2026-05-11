---
sidebar_position: 4
id: trigger-hints
title: Trigger Hints
sidebar_label: Trigger Hints
---

## Hints and common mistakes

### Avoid using illuminance as a trigger

The illuminance is a value that is updated if the other state of the sensor (motion sensor - motion / door sensor - open) changes. With other amounts, no change in illuminance will be counted if no motion has been detected or the door has not been opened. Using illuminance directly as a trigger means that your manipulator is only triggered if the state of the device has been changed (motion or door opening) and a change in illuminance has been counted along with it.

The right approach is to use **motion as the trigger** and check illuminance as a condition inside the handler. Motion is a discrete event — it happens, and the handler runs once. Inside that handler, you can check whether the room is dark enough to actually need the lights.

```js
// Fires constantly — every illuminance update
Shelly.setTriggerOnAnyChange(motionSensor, "illuminance < 50", () => light.on = true);

// Fires on motion, then checks illuminance as a condition
function turnOnLights() {
  if (motionSensor.illuminance < 50) {
    light.on = true;
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnLights);
```

---

### Avoid equality checks in trigger conditions

Trigger conditions with `=` on numeric sensor values are unreliable. A sensor reporting temperature will send values like `24.8`, `25.1`, `25.3` — it will almost never land on exactly `25.0`. If your trigger waits for `"temperature = 25"`, it may never fire.

Use range operators instead — `>`, `<`, `>=`, `<=`.

```js
// May never fire — sensor might skip exactly 25
Shelly.setTriggerOnce(tempSensor, "temperature = 25", handler);

// Fires as soon as temperature crosses the threshold
Shelly.setTriggerOnce(tempSensor, "temperature > 25", handler);
```

Equality (`==`) is reliable for discrete states — like `"motion"`, `"open"`, `"closed"`, or virtual device properties with fixed values like `"atHome == true"`. For any numeric measurement from a physical sensor, always use a range.

---

### Do not re-check the trigger condition inside the handler

When a trigger fires, you already know the condition that caused it was true at that moment. Repeating that same check inside an `if` statement is redundant — and can create confusion when the logic gets more complex.

```js
// The trigger already confirmed motion is true — checking again adds nothing
function turnOnLights() {
  if (motionSensor.motion) {
    light.on = true;
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnLights);

// Trust the trigger — run the action directly
function turnOnLights() {
  light.on = true;
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnLights);
```

The `if` block inside a handler is for **additional conditions** that are not part of the trigger — things like checking a second device, validating a time window, or reading a global variable. It is not for re-confirming what the trigger already checked.

---

### When to use a condition instead of a trigger

Not every piece of logic belongs in a trigger condition. If a value needs to be checked **alongside** a trigger — not as the reason for firing — it belongs in the handler as a condition.

A good rule of thumb: the trigger answers *when does the script run*, and the condition answers *should the action actually happen right now*.

In this example, motion is the reason the script runs. Illuminance is a gate — it determines whether the lights should actually turn on.

```js
// motion = trigger (why we run)
// illuminance = condition (whether we act)

function turnOnLights() {
  if (motionSensor.illuminance < 50) {
    lights.turnOn();
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnLights);
```

Use a condition inside the handler when:
- You need to check a **second device** that is not the trigger source.
- You need to verify a **time window** with `checkActiveTime` or `checkSchedule`.
- You need to read a **global variable** — for example, a counter or a flag set by another part of the script.

---

### Use hold-off to filter out sensor noise before acting

Physical sensors often oscillate around a threshold. A temperature sensor near 25°C might report `24.9`, `25.1`, `24.8`, `25.2` in quick succession — each crossing fires a new trigger. `setTriggerWithHoldOff` requires the condition to remain continuously true for a minimum duration before the handler runs.

```js
// Fires on every threshold crossing, including brief fluctuations
Shelly.setTriggerOnce(tempSensor, "temperature > 25", function() {
  notifications.send("Temperature threshold crossed");
});

// Fires only after temperature has stayed above 25°C for 10 uninterrupted minutes
Shelly.setTriggerWithHoldOff(tempSensor, "temperature > 25", 10, function() {
  notifications.send("Temperature has been elevated for 10 minutes");
});
```

Use `setTriggerWithHoldOff` when false positives are a problem: sensor jitter, doors that bounce, or illuminance that fluctuates around a threshold at dawn and dusk.

---

### Use schedule triggers instead of polling for clock-based actions

If an action must happen at a specific time of day, use `setScheduleTrigger` — not `setTimerTrigger` with a time check inside the handler. A timer-based workaround fires on every interval, computes the current time, and does nothing the vast majority of the time. Schedule triggers fire exactly when needed and express the intent clearly.

```js
// Wrong — runs every 5 minutes, checks if it is 07:00,
// and wastes 287 out of 288 daily firings doing nothing
Shelly.setTimerTrigger(5, function() {
  var t = Shelly.getTime();
  if (t.hours === 7 && t.minutes === 0) {
    lights.on = true;
    coffeemaker.on = true;
  }
});

// Right — fires at exactly 07:00 on weekdays
Shelly.setScheduleTrigger("07:00", [1,2,3,4,5], function() {
  lights.on = true;
  coffeemaker.on = true;
});

// Right — fires once on a specific date and time (e.g. end of a vacation)
Shelly.setDateTimeTrigger("2026-07-20", "22:00", function() {
  lights.off = true;
});
```

---

### Use `setTimerTrigger` for polling, not as a substitute for device events

`setTimerTrigger` fires unconditionally at a fixed interval — it does not watch any device property. This makes it the right choice when there is no natural device event to react to: checking battery levels across devices, sending periodic status reports, or simulating presence.

| Interval | Fires/day | Notes |
|---|---|---|
| 1 min | 1 440 | Use only for truly critical polling |
| 5 min | 288 | Acceptable for frequent checks |
| 15 min | 96 | Good general-purpose polling |
| 60 min | 24 | Safe, standard |
| 120 min | 12 | Light background task |

```js
// Wrong — polling the door every minute when the device already
// fires an event the moment the state changes
Shelly.setTimerTrigger(1, function() {
  if (doorSensor.open) {
    alarm.on = true;
  }
});

// Right — react to the door event directly; no polling needed
Shelly.setTriggerOnce(doorSensor, "open", function() {
  alarm.on = true;
});

// Right use of setTimerTrigger — battery drains gradually; no event fires for it
Shelly.setTimerTrigger(60, function() {
  if (motionSensor.battery < 20) {
    notifications.send("Battery low on motion sensor");
  }
});
```

---

### Do not use `setTriggerOnAnyChange` on fast-updating numeric properties

`setTriggerOnAnyChange` fires every time the watched property reports a new value. For a door sensor's `open` state or a relay's output, that is a few times per day. For a property like EMeter power, temperature from a live sensor, that can be tens of times per minute — and your handler runs every single time.

```js
// Fires constantly — every power reading triggers the handler
Shelly.setTriggerOnAnyChange(emeter, "power > 200", function() {
  notifications.send("High power draw detected");
});

// Right — door state changes rarely; reacting to every change is exactly what you want
Shelly.setTriggerOnAnyChange(doorSensor, "open", function() {
  alarm.on = true;
});
```

Use `setTriggerOnAnyChange` for properties that change slowly and discretely: door open/closed, relay output, button state, presence.