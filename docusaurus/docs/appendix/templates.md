---
sidebar_position: 3
id: templates
title: Frequently used Script templates
sidebar_label: Script templates
---

**Air condition heating** - Turns AC on/off based on room temperature. See the **[example](https://docs.sp.infn.dev/appendix/examples-list/parameters/bedroom-temp-ac-control/)**.

**Auto power saver** - Turns off house lights and AC when the main door is closed. See the **[example](https://docs.sp.infn.dev/appendix/examples-list/active-time/turn-off-lights-and-ac/)**.

**Motion light** - Turns the light on when motion is detected. See the **[example](https://docs.sp.infn.dev/appendix/examples-list/active-time/turn-on-light-motion-detected/)**.

**Mourning routine starter** - Turns on the kitchen light and coffee machine at 7:00 AM on weekdays. See the **[example](https://docs.sp.infn.dev/appendix/examples-list/combined-automations/turn-on-kitchen-light-coffee/)**.

**Car charge status** - Sends notifications based on car charging status using power meter. See the **[example](https://docs.sp.infn.dev/appendix/examples-list/notifications/car-charge-status/)**.

**Smart curtain controller** - Opens or closes the curtains based on light levels.

**Humidy regulator** - Turns the humidifier on when the air is too dry and off when humidity
rises above the ideal range.

**Night power saver** - Turns off the TV and AC during late-night hours when no motion is detected.

**Window alert** - Sends a phone notification whenever the window is opened.

**Smart AC controller** - Turns on the AC when it's hot, but only if the window is closed and turns if off when the temperature drops.

**Auto power saver with motion** - Turns TV, lights and AC off when there is no motion in living room and bedroom for 15 minutes. If motion is detected again after 18:00, the lights turn on.

**Window aware heating** - Turns heating on when temperature is below threshold and all windows are closed.

**Weekday morning starter** - Turns on the kitchen light and coffee machine at 7:00 AM on weekdays. If it's dark and someone is at home - both turn on; if it is bright - only the coffee machine turns on.

**Night motion control** - Turns off lights and AC between 00:00 and 05:00 if there is no motion. If motion is detected during this period, only the hallway light turns on, while AC stays off.

**Smart bathroom heating** - Controls bathroom heating based on temperature and motion. If temperature falls below 20°C and motion is detected - heating turns on.

**Smart entry control** - Controls hallway light and TV based on door opening time and room motion.

**Smart hallway lighting** - Turns on hallway light when motion is detected and it is dark. The light stays on for 5 minutes, then turns off if no further motion is detected.

**Smart pool heating** - Controls pool heating based on water temperature and pump status.

**Garage motion light** - Controls garage light based on two motion sensors. If either motion sensor detects movement - light turns on.

**Button door control** - Controls doors based on button presses. If any button is pressed twice - front door closes. If any button is pressed three times - garage door opens.

**AC window control** - Controls AC based on window status and temperature. If AC is on and the window opens - AC turns off and a notification is send.

**Morning temp control** - Controls kitchen heating based on morning temperature.

**Motion aware living room** - Turns on living room light based on motion and light.

**Evening heating control** - Controls evening heating based on temperature and window status.

**Night auto-off and coridor light** - Turns off TV and AC if there is no motion at night for at least 15 minutes. Turns on corridor light if motion is detected.
