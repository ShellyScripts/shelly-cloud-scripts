---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script Structure
---

The script represents a _JavaScript_ program that runs on your Shelly environment to create custom automation.

With scripts you can do things like:

- React to events (power change, sensor value).
- Make logic like if/else, timers.

The program contains 3 main functions:

- `init()`.
- `when()`.
- `doBlock()`.

You can create whatever functions you want. A useful additional function is `elseBlock()`.

```js
// init devices

function init() {}

function when() {}

function doBlock() {}

function elseBlock() {}

// main

if (when()) {
  doBlock();
} else {
  elseBlock();
}
```

## Functions

`init()`

This is the script’s initialization/startup block. It runs once when the script is started or when you added new things to the code. Its purpose is to prepare the automation before any logic is evaluated.

In _init()_ you typically:

- Define/load parameters (thresholds, IDs, limits) and validate them.
- Set initial state variables (flags, counters).
- Register triggers/event listeners (motion, input change, power/temperature threshold, repeated triggers).
- Set active time windows and scheduling behavior.
- Start timers/intervals for periodic checks or cooldowns.
- Do initial reads/sync (fetch current device states so the script starts consistently).

`when()`

Returns _true_ when the parameters meet a given condition/event.

`doBlock()`

Runs if the _when()_ block returned _true_.
_doBlock()_ triggers a defined action when the condition(s) is met.

### Relationship between init() and when()

**init()** sets the script up (registers triggers, active time, timers). Those triggers decide when the script should re-evaluate. When an event happens, the script evaluates **when()**. If **when()** returns _true_, then **doBlock()** runs and performs the actual actions (turn on/off, set values, delayed actions, etc.).

### Difference between init() and when()

**init()**: one-time initialization at script edit. You configure "what to listen for" and prepare variables/state.
**when()**: the rule/condition check. It runs whenever the script is triggered and returns true/false ("should I act now?").

### Script flow summary (init -> when -> doBlock)

1. **init()** (runs once at start/restart)

You "set the rules": define parameters/variables, set Active time, and register triggers (motion, input change, temperature threshold, schedule, etc.).

2. **when()** (runs on each trigger)

The script checks your logic and returns true/false: "Are the conditions met right now?".

3. **doBlock()** (runs only if _when()_ is true)

The script performs the actions: switch a relay, dim lights, start/stop AC, run a delayed command.
