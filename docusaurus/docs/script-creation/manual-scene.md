---
sidebar_position: 4
id: manual-scene
title: Manual Scene - using UI
sidebar_label: Manual Scene
---

A Manual (UI) Scene is the straightforward, no‑code way to build automations in Shelly Smart Control. It is designed for users who want logic without writing JavaScript, relying instead on guided dialogs that assemble the entire automation step by step.

You choose what should trigger the scene, define how to interpreted the trigger, and then specify the actions that should run when the conditions are met. The interface walks you through each decision - selecting devices, choosing properties, setting thresholds, and finally adding the actions in the **doBlock** function - so the whole automation is created visually.

This approach makes it easy to build reliable Scenes quickly, while still offering enough flexibility to cover most everyday automation needs.

<img src="/img/script-creation/open-scene-modal.png" alt="Open scene modal" width="600" />

<!-- ![Open scene modal](images/open-scene-modal.png) -->

We start with adding a condition (rule that must be true to run an action).
A Scene condition is the rule in the **when** part of a scene that decides if/when the scene should run
It is usually built from one or more checks, such as:

- _Device-based_ - a device state/value (relay ON/OFF, temperature, humidity, motion, door open, power, etc.).
- _Time-based_ - specific time, weekdays, or time window.
- _Solar_ - sunrise/sunset (based on location).
  There are several conditions between which the user can choose:

<img src="/img/script-creation/scene-add-condition.png" alt="Scene add condition" width="600" />

<!-- ![Scene add condition](images/scene-add-condition.png) -->

| Condition              | Description                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Device based           | Scene runs only when a specific Shelly device state/value matches a rule                                               |
| Time based             | Scene runs only when the current time/date matches rules                                                               |
| Alarm based            | Scene runs with an alarm set                                                                                           |
| Weather forecast based | Scene can trigger based on the forecasted weather for your location (not a local sensor).                              |
| Sunrise/Sunset based   | Scene that triggers actions according to the sunrise or sunset time for your location (automatically adapts by season) |

We can add conditions and combine them with _AND_/_OR_.
