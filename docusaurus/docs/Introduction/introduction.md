---
title: "Welcome"
sidebar_position: 1
slug: /
---

# Welcome

This documentation is here to guide you through the main parts of the Shelly Control scripts in a simple and approachable way.

We will start by looking at the different ways scenes can be created, giving you a clear picture of the templates and deviced that are used.

Then we will walk you through the scripts - how they are structured, what they do, and how you can create your own.

You will also find an overview of the devices used in the system and how each one fits into the bigger workflow. To make your work easier, we have included the templates that support the project and help keep everything consistent.

Throughout the documentation, you will see screenshots that show how the features look in action, along with code examples that demonstrate how to use them in practice. The goal is to make everything as understandable as possible, so you can quickly get comfortable and start building your own scripts.

#### Example

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnce("o1On");
}

function doBlock() {
  relay.o1On = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

#### Summary

This script **turns OFF** the relay output (o1) with a 5‑second delay whenever the output is switched **ON**. It uses a one‑time trigger bound to the o1On event, so the action executes automatically when the relay output becomes active.

#### How it works

#### Device

- References the light device obtained through

```js
var relay = deviceFactory.getDevice("x");
```

- It provides access to the device's output (o1On) and allows registering triggers for its events.

#### Initialization

- Registers a one‑time trigger for the event **o1On** using

```js
function init() {
  relay.setTriggerOnce("o1On");
}
```

- This means the script will run **doBlock()** the next time output o1 turns **ON**.
- The trigger itself ensures the script runs only once per **ON event**.

#### Action execution

- Executes when the relay's output o1 turns **ON**
- Sets o1On to false with a delayed action:

```js
function doBlock() {
  relay.o1On = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

- `value: false` - turns the output OFF
- `delay: { wait: 5, unit: "seconds" }` - schedules the OFF command to run 5 seconds later

The result is a timed auto‑off behavior - the relay turns ON, stays ON for 5 seconds, then turns OFF automatically.
