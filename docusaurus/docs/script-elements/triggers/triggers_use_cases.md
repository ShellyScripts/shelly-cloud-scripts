---
sidebar_position: 4
id: trigger-hints
title: Trigger Hints
sidebar_label: Trigger Hints
---

### `setTriggerOnAnyChange`

**How often:** Every time the watched property changes.

**Use when:**
- The property changes slowly and infrequently (battery level, door open/closed, relay state).
- You need to capture the sensor's value *at the moment it changes*, not on a schedule.
- There is no natural edge (the value fluctuates continuously and you want to act on every dip/spike).

**Avoid when:**
- The property is a fast-updating numeric (EMeter power, continuous illuminance, temperature from a fast sensor) — prefer `setRepeatedTrigger` or `setTimerTrigger` to poll at a controlled interval.
- The action is a one-time state change (turn on a light) — prefer `setTriggerOnce`, which fires only on transition.
- The condition is something that would stay true for a long time while the property keeps updating.

---

### `setRepeatedTrigger`

**How often:** Fires once on condition entry, then every **60 seconds** while condition stays true. A condition that holds for one hour = 60 additional executions.

**Use when:**
- Continuous re-evaluation *is* the core logic: temperature regulation, humidity control, power draw monitoring.
- The action needs to keep being applied periodically (e.g. "keep the AC on and re-send the command in case it dropped").
- The condition can end (when it does, the repeated firing stops automatically).

**Avoid when:**
- The action should happen once (turning on a light, sending one notification) — use `setTriggerOnce`.
- The condition is almost always true — this becomes a 1440-fires/day timer with a device lookup on every fire.

---

### `setTimerTrigger`

**Fires per day by interval:**

| Interval | Fires/day |
|---|---|
| 1 min | 1 440 — use only for critical polling |
| 5 min | 288 — acceptable for frequent checks |
| 15 min | 96 — good general-purpose polling |
| 60 min | 24 — safe, standard |
| 120 min | 12 — light |

**Use when:**
- You need to poll a sensor or run logic at a regular interval that has no natural event trigger.
- Presence simulation, periodic status reports, recurring checks where no device event fits.

**Avoid when:**
- The action should happen at a specific clock time → use `setScheduleTrigger`.
- The action should happen once → use `setDateTimeTrigger`.
- The action should happen when a device changes state → use `setTriggerOnce`.
- You are tempted to use 1-minute interval for something that could be event-driven.


# Common automation patterns

### Motion-activated light with darkness check
```
Trigger:    setTriggerOnce — motion event (the transition from no-motion to motion starts it)
Condition:  if (sensor.illuminance < 30) inside handler (darkness is a gate, not the cause)
Action:     light.on = true
```
The trigger is motion. Darkness is checked *after* motion fires. Never trigger on illuminance here — you want a response to presence, not to every light-level update.

---

### Dark → pink light (illuminance-based)
```
Trigger:    setTriggerOnAnyChange(sensor, "illuminance < 30", h) — OR —
            setRepeatedTrigger(sensor, "illuminance < 30", h)  if continuous re-application needed
Action:     colorLight on + pink color
```
If the light should turn on once when it gets dark: use `setTriggerOnce` or `setTriggerWithHoldOff` to avoid firing on every small illuminance fluctuation.
If the light must stay on and be re-applied every minute while dark: use `setRepeatedTrigger`.

---

### Scheduled morning routine
```
Trigger:    setScheduleTrigger("07:00", [1,2,3,4,5], h)
Condition:  optional — check motion (is anyone awake?)
Action:     coffee.on, lights on
```

---

### Temperature regulation (continuous)
```
Trigger:    setRepeatedTrigger(sensor, "temperature > 28", h)  — fires every minute while hot
Action:     ac.on = true
```
`setRepeatedTrigger` is justified here because the AC command may need to be re-sent and the condition is intrinsically continuous.

---

### Debounced sensor (avoid false positives)
```
Trigger:    setTriggerWithHoldOff(sensor, "temperature > 25", 10, h)  — only after 10 stable min
Action:     sendNotification
```

---

### One-off event
```
Trigger:    setDateTimeTrigger("2026-06-01", "22:00", h)
Action:     lights.off
```

---

### Periodic polling
```
Trigger:    setTimerTrigger(60, h)  — every hour
Condition:  if (sensor.battery < 20) inside handler
Action:     sendEmailNotification
```

---

### Button step-cycle (global state)
```
Trigger:    setTriggerOnce(button, "o1PressedOnce", h)
Global:     global.step tracks which step we are on
Condition:  if/else branches on global.step value
Action:     different device action per step
```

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