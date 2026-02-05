---
sidebar_position: 6
---

### Functional distinction between trigger and condition

- Trigger (set in init()) is what wakes the automation up. It defines the event(s) that cause the system to re-check your logic. In this script, only the button double-press is registered as a trigger.

- when() is the decision rule. It is evaluated when a trigger fires; only if it returns _true_ doBlock() will execute.
