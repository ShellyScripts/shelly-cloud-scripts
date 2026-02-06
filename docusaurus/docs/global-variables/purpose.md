---
sidebar_position: 2
---

# Purpose

Global variables are useful for a wide range of automation scenarios, including:

**State / memory tracking**
Examples:

- armed/unarmed mode
- last motion timestamp
- already executed today flag
- last known temperature

**Counters and statistics**
Examples:

- number of activations
- retry attempts
- daily usage counters

**Configuration values**
Examples:

- thresholds
- delays

**Debounce / cooldown logic**
Prevent repeated or rapid actions, such as ensuring an AC unit cannot be toggled again for 10 minutes.

## Summary

A Global variable:

- Stores persistent state across script runs and device restarts
- Can be read or updated
- Works across all major script blocks (Init, When, Do, Else)
- Helps build reliable, stateful automations
