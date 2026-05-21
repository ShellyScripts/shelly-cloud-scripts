---
title: Triggers
sidebar_position: 1
---

## Quick reference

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

All four trigger types watch a device property, but they differ in when and how often they call the handler.

| Type                   | Fires when                              | Re-fires?                                                                                   |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| `once`                 | Condition becomes true                  | Yes — but only after the condition becomes false and true again                             |
| `anyChange`            | Property changes and condition is valid | Yes — every time the value updates and the condition is still valid                         |
| `holdOff`              | Condition stays true for N minutes      | Yes — but only after the condition becomes false and then true again for the desired period |
| `repeated`             | Condition is true                       | Yes — immediately and every minute while it stays true                                      |

Triggers are evaluated independently. If a scene contains multiple triggers, the scene will run when any one of them activates unless additional conditions are configured.
