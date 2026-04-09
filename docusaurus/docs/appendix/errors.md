---
sidebar_position: 4
id: errors
title: Common Errors
sidebar_label: Errors
---

## Error categories

Here are the errors that appear when a script is invalid. All errors are shown when the scene is saved.

### Syntax / parse errors

Missing brackets, commas, or quotes prevent the script from starting.

- **Invalid script** - The script you provided is invalid.
- **Unsupported syntax** - This feature is not allowed in scripts. Use Shelly triggers and scheduling methods instead.
- **Failed to convert scene**.

### Runtime errors

Code executes then crashes (for example, calling a method on undefined).

- **Js run failed** - Error during JavaScript run.
- **Uninitialized global** - The global variable is used but was never initialized. Add **global.variableName** = value; before using it.
- **Command type mismatch** - Type mismatch for assignment **deviceName.field**: expected a type but got other type.

### Device / ID errors

Incorrect device IDs in `getDevice(...)` return no device object.

- **Missing device** - A required device is missing.
- **Invalid device command** - Device command is invalid.
- **Invalid device check** - Device check is invalid.
- **Read only field command** - Field is read-only and cannot be used in a command.
- **Write only field check** - Field is write-only and cannot be used in a check.
- **Too many commands** - Scene device commands exceed the max limit.

### Logic errors

Conditions or boolean logic (AND/OR) are incorrect, producing unexpected behavior.

- **Script has no triggers or actions** - The script must have at least one trigger and one action.
- **Script has no triggers** - The script has actions but is missing triggers. Please add at least one trigger.
- **Script has no actions** - The script has triggers but is missing actions. Please add at least one action.
- **Trigger mismatch**.

### Timer / event issues

Duplicated handlers, infinite loops, or overly frequent triggers cause instability.

- **Invalid trigger declaration** - Trigger declaration does not exist.
- **Invalid trigger check** - Invalid check in trigger declaration.
- **Solar trigger premium feature** - Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them.

When an error occurs, the UI shows an error dialog with the stack trace and line number to help debugging.

## How to prevent script errors

- **Validate device IDs** - Confirm each ID exists and the device is reachable.
- **Guard against undefined** - Check objects and properties before use.
- **Keep logic simple** - Prefer clear comparisons and named boolean variables over nested expressions.
- **Avoid duplicated listeners** - Ensure that the same handler is not registered multiple times.
- **Test incrementally** - Add logging and verify each step before adding complexity.
