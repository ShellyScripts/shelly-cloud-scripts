---
sidebar_position: 6
---

# Alarm Action

An Alarm Action an automation action that allows a Script to **enable**, **disable**, or **toggle** a predefined alarm.

It provides a simple way to integrate alarm states into your automations, making it possible to trigger alerts, activate safety routines, or synchronize alarms with other device events.

Alarm Actions are typically used when you want your automation logic to interact directly with the alarm in a fast and consistent way.

---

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

---

## More examples

- **[Motion alarm in darkness](https://docs.sp.infn.dev/examples/scripts/motion-alarm-in-darkness)**

---

## Creation through the UI

Select **Snippets**, the **Action**. Then, switch to the **Alarm** tab, where you can pick a specific alarm and define how the script should control it.

<img src="/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
