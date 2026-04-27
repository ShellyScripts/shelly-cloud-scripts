---
sidebar_position: 5
id: errors
title: Common Errors
sidebar_label: Errors
---

## Error categories

Script errors fall into 2 main groups: **preprocessing errors** (caught before the script starts) and **runtime errors** (caught while the script is running). 

When a script is saved, it is processed and validated. The system performs multiple checks to ensure the script is correct and safe to run. If any errors are detected during this validation phase, the script is not activated until all issues are resolved. All errors are shown when the script is saved.

## Preprocessing errors

These errors appear **before** the script runs. They happen during validation, parsing or logic checks.

### Syntax / parse errors

Missing brackets, commas or quotes prevent the script from starting.

- **Invalid script** - The script you provided is invalid.
- **Unsupported syntax** - This feature is not allowed in scripts. Use Shelly triggers and scheduling methods instead.
- **Failed to convert scene**.

### Device / ID errors

Incorrect device IDs or invalid device operations.

- **Missing device** - A required device is missing.
- **Invalid device command** - Device command is invalid.
- **Invalid device check** - Device check is invalid.
- **Read only field command** - Field is read‑only and cannot be used in a command.
- **Write only field check** - Field is write‑only and cannot be used in a check.
- **Too many commands** - Scene device commands exceed the max limit.

### Logic structure errors

Issues in the script structure that prevent execution.

- **Script has no triggers or actions** - The script must have at least one trigger and one action.
- **Script has no triggers** - The script has actions but is missing triggers.
- **Script has no actions** - The script has triggers but is missing actions.
- **Trigger mismatch**.
- **Invalid trigger declaration** - Trigger declaration does not exist.
- **Invalid trigger check** - Invalid check in trigger declaration.
- **Solar trigger premium feature** - Sunrise and sunset conditions require a premium subscription.

## Runtime errors

These errors occur **while the script is running**. The script starts, but something goes wrong during execution. During execution, the system continuously monitors the script to ensure it does not violate sandbox limits. If the script exceeds these limits it is automatically stopped and a runtime error is shown.

### Execution errors

- **Js run failed** - Error during JavaScript run.
- **Uninitialized global** - A global variable is used before being initialized. Add `global.variableName = value;` before using it.
- **Command type mismatch** - Type mismatch for assignment `deviceName.field`.

### Timer / event issues

Problems caused by duplicated handlers, infinite loops or overly frequent triggers.

- **Invalid trigger check** - Trigger logic failed during execution.
- **Infinite loops** - Scripts are stopped automatically if they run endlessly and exceed the allowed execution time.
- **Recursion limits** - Scripts that recurse too deeply are terminated once they reach the maximum recursion depth.

When an error occurs, the UI shows an error dialog to help debugging. When a runtime error occurs, the script is automatically marked as inactive and stops running until it is manually fixed and re‑enabled.

## How to prevent script errors

- **Validate device IDs** - Confirm each ID exists and the device is reachable.
- **Guard against undefined** - Check objects and properties before use.
- **Keep logic simple** - Prefer clear comparisons and named boolean variables.
- **Avoid duplicated listeners** - Make sure the same handler is not registered multiple times.
- **Test incrementally** - Add logging and verify each step before adding complexity.
