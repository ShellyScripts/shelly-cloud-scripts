---
sidebar_position: 7
---

# Active time

Sets a _time window_ when an action is allowed to run. Outside the window, the action wont't execute.

You set an interval in which an action can be performed.
First, select a day(s) of the week using a checkbox.

> ⚠️ At least 1 day must be selected.

Then a start and end time interval is selected.

> ⚠️ The interval must be at least 1 minute.

Active time is initialized in the `init()` function.

> ⚠️ If you do not specify a time interval, the default one is used, which is (00:00 - 23:59), (Monday - Sunday).
