---
sidebar_position: 1
id: script-templates
title: Examples of Script templates
sidebar_label: Script templates
---

Templates provide a starting point for creating scripts. They offer a structured foundation that includes predefined logic, event handling, and common automation patterns, allowing users to build reliable scenes quickly and with minimal effort.

**Using templates offers several advantages:**

- **Faster setup** - No need to build a script entirely from scratch.
- **Fewer mistakes** - The core structure, events, and timers are already implemented correctly.
- **Best practices included** - Common patterns such as overheat protection, delays, and retry logic are built in.
- **Easy to customize** - In most cases, only a few values need to be adjusted (device IDs, thresholds, timeouts).
- **Based on real user scenarios** - The provided templates are derived from actual scenes that users frequently create.
- **Cover the most common automations** - Each template implements a widely used automation pattern, ensuring relevance and practicality.
- **Accessible for non‑programmers** - Templates make it possible for users with no coding experience to create complex and reliable scenes by simply modifying predefined parameters.

> ⭐ **Templates serve as both a learning tool and a productivity booster**
>
> This allows users of all skill levels to create proper automations.

---

## Templates

`Air condition heating` - turns AC on/off based on room temperature.

`Auto power saver` - turns off house lights and AC when the main door is closed.

`Smart curtain controller` - opens or closes the curtains based on light levels.

`Humidy regulator` - turns the humidifier on when the air is too dry and off when humidity
rises above the ideal range.

`Motion light` - turns the light on when motion is detected.

`Mourning routine starter` - turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

`Night power saver` - turns off the TV and AC during late-night hours when no motion is detected.

`Window alert` - sends a phone notification whenever the window is opened.

`Smart AC controller` - turns on the AC when it's hot, but only if the window is closed, and turns if off when the temperature drops.

`Auto power saver with motion` - turns TV, lights and AC off when there is no motion in living room and bedroom for 15 minutes. If motion is detected again after 18:00, the lights turn on.

`Window aware heating` - turns heating on when temperature is below threshold and all windows are closed.

`Weekday morning starter` - turns on the kitchen light and coffee machine at 7:00 AM on weekdays. If it's dark and someone is at home - both turn on; if it is bright - only the coffee machine turns on.

`Night motion control` - turns off lights and AC between 00:00 and 05:00 if there is no motion. If motion is detected during this period, only the hallway light turns on, while AC stays off.

`Smart bathroom heating` - controls bathroom heating based on temperature and motion. If temperature falls below 20°C and motion is detected - heating turns on.

`Smart entry control` - controls hallway light and TV based on door opening time and room motion.

`Smart hallway lighting` - turns on hallway light when motion is detected and it is dark. The light stays on for 5 minutes, then turns off if no further motion is detected.

`Smart pool heating` - controls pool heating based on water temperature and pump status.

`Garage motion light` - controls garage light based on two motion sensors. If either motion sensor detects movement - light turns on.

`Button door control` - controls doors based on button presses. If any button is pressed twice - front door closes. If any button is pressed three times - garage door opens.

`Car charge status` - sends notifications based on car charging status using power meter.

`AC window control` - controls AC based on window status and temperature. If AC is on and the window opens - AC turns off and a notification is send.

`Morning temp control` - controls kitchen heating based on morning temperature.

`Motion aware living room` - turns on living room light based on motion and light.

`Evening heating control` - controls evening heating based on temperature and window status.

`Night auto-off and coridor light` - turns off TV and AC if there is no motion at night for at least 15 minutes. Turns on corridor light if motion is detected.
