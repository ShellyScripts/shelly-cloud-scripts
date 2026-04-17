---
sidebar_position: 9
---

# Active time

Sets a time window when a script is allowed to run. Outside the window, the script wont't execute.

**You set an interval in which a script can be performed:**

- First, select a day(s) of the week using a checkbox (at least 1 day must be selected).
- Then a start and end time interval is selected (at least 1 minute).

:::important
You should specify a time interval; otherwise, the default one will be used: (00:00 - 23:59), (Monday - Sunday).
:::

## Example

This script sends a notification when the motion sensor battery is below 20% on weekdays between 17:00 and 20:00 (180 minutes). The trigger makes the script re-evaluate whenever the battery property updates. Then, the active time is checked and if the condition is true, an email is sended.

```js title="check-battery-status.js" file=../scripts/check-battery-status.js

```

## More examples

- **[Movie night](https://docs.sp.infn.dev/examples/active-time/movie-night)**
- **[Turn off lights and AC when the door is closed](https://docs.sp.infn.dev/examples/active-time/turn-off-lights-and-ac)**
- **[Turn the light on when motion is detected](https://docs.sp.infn.dev/examples/active-time/turn-on-light-motion-detected)**
- **[Automation for cooking](https://docs.sp.infn.dev/examples/active-time/automation-for-cooking)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/global-variables/washing-machine-monitor)**
- **[Kitchen lights hourly on at evening](https://docs.sp.infn.dev/examples/active-time/kitchen-lights-hourly-on-evening)**
- **[Automatically control AC](https://docs.sp.infn.dev/examples/virtual-devices/automatically-control-ac)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#active-time)**.
