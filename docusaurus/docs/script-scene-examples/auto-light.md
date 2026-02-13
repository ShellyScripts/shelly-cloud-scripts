---
sidebar_position: 1
---

# Auto Re-Enable Light

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnAnyChange("off");
}

function doBlock() {
  relay.off = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

## Summary

This script makes sure the “Light” relay can’t stay OFF. Whenever the relay is turned OFF, it automatically turns it back ON after 5 seconds.

## How it works

- **relay** - points the script to the relay/light device.
- **init()** - setTriggerOnAnyChange("off") makes the script react whenever the relay’s OFF state changes (it gets switched off).
- **doBlock()** - sets relay.off = false with a 5-second delay, which effectively means “turn it ON after 5 seconds”.
