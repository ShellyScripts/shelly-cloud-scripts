---
sidebar_position: 6
---

# Alarm Action

An Alarm Action an automation action that allows a Script to **enable**, **disable**, or **toggle** a predefined alarm.

It provides a simple way to integrate alarm states into your automations, making it possible to trigger alerts, activate safety routines, or synchronize alarms with other device events.

Alarm Actions are typically used when you want your automation logic to interact directly with the alarm in a fast and consistent way.

```js
var alarm = Shelly.getAlarm("x");

alarm.enable();
```

```js
var alarm = Shelly.getAlarm("x");

alarm.disable();
```

```js
var alarm = Shelly.getAlarm("x");

alarm.toggle();
```

## More examples

:::note
Motion alarm in darkness - removed.
:::

<!-- - **[Motion alarm in darkness](https://docs.sp.infn.dev/alarms/motion-alarm-in-darkness)** -->

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#alarm-action)**.
