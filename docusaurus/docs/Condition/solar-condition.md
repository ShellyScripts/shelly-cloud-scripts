---
sidebar_position: 7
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
