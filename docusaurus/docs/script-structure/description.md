---
sidebar_position: 2
id: description
title: How scripts work
sidebar_label: How scripts work
---

Scripts in Shelly are event‑driven automations. They run only when something happens - a device changes state, a value crosses a threshold, or a scheduled moment is reached. This page explains how scripts behave after a trigger fires, how events are processed, and how to keep automations stable and predictable.

## Event‑driven execution

A script does not run continuously. It executes only when a new event occurs. If nothing changes, the script remains inactive.

Events can be:

- Sensor reporting a new value; 
- Device toggling ON or OFF; 
- Numeric value crossing a limit;  
- Scheduled time being reached;  

Once an event arrives, the script evaluates its logic and decides whether to run.

:::important
Triggers are important for scripts. Without them, the script cannot be executed. 

Triggers cannot be used inside actions or handler functions.
:::

## Preventing repeated executions

Scripts do **not** loop automatically. If a condition stays true, the script will **not** re-run until a new event happens. To create repeated behavior, use timers, repeated triggers or your own scheduling logic.

## Script lifecycle

A script follows a predictable flow:

1. **Initialization**  
   The script loads, registers its triggers, and prepares internal state.
2. **Event occurs**  
   A device update, threshold crossing, or time event is received.
3. **Condition evaluation**  
   The script checks whether the event matches the logic you defined.
4. **Action execution**  
   Commands are sent to devices, variables are updated and follow‑up actions are scheduled.

## Why this matters

Understanding how scripts work helps you:

- Avoid unwanted repeated executions; 
- Design stable automations;  
- Use timers correctly; 
- Build more advanced logic without unnecessary complexity; 

This page focuses on **script behavior**, while the **[Triggers](https://docs.sp.infn.dev/triggers/overview)** page explains how scripts are started. Together, they give a complete picture of how Shelly automations work.
