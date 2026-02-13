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

## Simple Example

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnce("o1On");
}

function doBlock() {
  relay.o1On = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

### Summary

This script makes sure the light relay can’t stay **OFF**. Whenever the relay is turned OFF, it automatically turns it back ON after 5 seconds.

### How it works

- **relay** - points the script to the relay/light device.
- **init()** - setTriggerOnAnyChange("off") makes the script react whenever the relay’s OFF state changes (it gets switched off).
- **doBlock()** - sets relay.off = false with a 5-second delay, which effectively means “turn it ON after 5 seconds”.
