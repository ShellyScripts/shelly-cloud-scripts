---
sidebar_position: 3
---

# Solar Condition

A Solar Condition is a time-based Scene Condition that becomes true relative to the local sunrise or sunset for the home’s configured location. It triggers before or after the selected event by a specified offset (e.g., “10 min before sunrise”).

:::note
Solar Condition is a **premium feature**.

It is a sun event-based trigger using your location.
:::

## Fields

- `Event` - What solar moment triggers it (sunrise or sunset).
- `Direction` - Wheter it is _before_ or _after_ a given position of the sun.
- `Time` - An offset from the event (optional - "0 min before/after" is valid).

## Example

This script reacts when the RGB light’s brightness drops below 30. After the trigger fires, it checks whether sunset has passed by at least five minutes. If the condition is met, the light is set to full brightness, then automatically dimmed after a delay, and finally turned off later in the evening.

<!-- prettier-ignore-start -->

```js title="sunset-light-routine.js" file=../../scripts/sunset-light-routine.js

```

<!-- prettier-ignore-end -->

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#solar-condition)**.

<!-- <img src="/img/conditions/script-page-add-solar-condition.png" alt="Script page add solar condition" width="600" /> -->
