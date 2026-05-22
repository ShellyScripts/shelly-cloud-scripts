---
title: Triggers
sidebar_position: 1
---

These tables summarize when each trigger type fires and how it behaves over time - use them as a quick reference when choosing the right trigger for your automation.

## Quick reference

A table that maps common automation intentions to the trigger type that fits them. If you know what you want the script to do, find the matching description in the left column to identify the right trigger.

| I want the script to run when...                                                     | Type                        |
| ------------------------------------------------------------------------------------ | -------------------------   |
| Something changes and I only care about the moment it changes                        | `once`                      |
| Something changes and I want it to re-run every time it changes and it is still true | `anyChange`                 |
| A condition becomes true and must stay true for N minutes                            | `holdOff`                   |
| A condition is true and I want to keep re-checking it every minute                   | `repeated`                  |
| Every N minutes                                                                      | `timer`                     |
| At a specific time on specific days of the week                                      | `schedule`                  |
| At a specific date and time, once                                                    | `datetime`                  |
| At sunrise or sunset (with an offset)                                                | `solar`                     |
| I trigger it explicitly                                                              | `manual`                    |

## Trigger behavior

All four trigger types watch a device property, but they differ in when and how often they call the handler. The table shows the exact condition that causes a trigger to fire and whether it will fire again if the condition remains true.

| Type                   | Fires when                              | Re-fires?                                                                                   |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| `once`                 | Condition becomes true                  | Yes — but only after the condition becomes false and true again                             |
| `anyChange`            | Property changes and condition is valid | Yes — every time the value updates and the condition is still valid                         |
| `holdOff`              | Condition stays true for N minutes      | Yes — but only after the condition becomes false and then true again for the desired period |
| `repeated`             | Condition is true                       | Yes — immediately and every minute while it stays true                                      |

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.
