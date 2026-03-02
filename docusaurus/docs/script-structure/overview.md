---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script Structure
---

A **Script** is a JavaScript program that runs on a Shelly device to implement custom automation. Scripts let you react to events, encode logic (if/else, timers, counters), and perform actions such as switching relays, setting values, or scheduling delayed commands. This page describes the typical script structure, the role of each function, and practical tips to keep automations reliable and maintainable.

---

## The three core blocks in scripts

A **Shelly Script** normally contains three main functions:

- **_init()_** - one-time initialization and registration of triggers.
- **_when()_** - condition evaluator that returns true or false.
- **_doBlock()_** - actions executed when when() returns true.

You may also add helper functions such as **_elseBlock()_**, utility functions, and any other modular code you need.

```js
// initialization
function init() {
  // register triggers, set defaults, start timers
}

// condition check
function when() {
  // return true when action should run
}

// action block
function doBlock() {
  // perform the automation actions
}

// optional fallback
function elseBlock() {
  // actions when when() is false
}

// conceptual runtime
if (when()) {
  doBlock();
} else {
  elseBlock();
}
```

---

### init - what to do at startup

Purpose: prepare the script environment so logic runs consistently after code changes.

**In init() you typically:**

- **Load and validate parameters** - thresholds, device IDs, time windows.
- **Set initial state** - flags, counters, last-run timestamps.
- **Register triggers** - event listeners for inputs, sensors, power/temperature thresholds, schedules.
- **Start timers or intervals** - periodic checks, cooldowns.
- **Perform initial reads** - fetch current device states so the script starts in a known state.

> - Keep init() idempotent
> - Running it multiple times (for example after an edit) should not create duplicate timers or listeners.

### when - the condition evaluator

Purpose: decide whether the automation should run now.

- Return true when the configured conditions are met (sensor values, time window, state flags).
- Keep when() fast because it may be called frequently by triggers.
- Avoid side effects inside when(); use it only to read state and compute a boolean result.

**Common checks inside when():**

- Compare sensor value to a threshold.
- Verify active time window and day of week.
- Ensure cooldown period has expired.

### doBlock and elseBlock - actions

**doBlock()** runs when **when()** returns true. It performs the automation actions:

- Send commands to devices.
- Start delayed actions or timers.
- Update persistent state (last-run timestamp, counters).

**elseBlock()** is optional and runs when **when()** is false. Use it for cleanup, reverting temporary states, or logging.

Design action blocks to be idempotent where possible:

**`repeated calls should not produce unintended side effects.`**

---

## Runtime flow summary

- **init()** - runs once at script start or after edits; registers triggers and prepares state.
- **Triggers fire** - events, timers, or scheduled checks cause the script to re-evaluate.
- **when()** - evaluated on each trigger; returns true or false.
- **doBlock() / elseBlock()** - executed based on when() result.
