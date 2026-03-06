---
sidebar_position: 4
id: errors
title: Common Errors
sidebar_label: Errors
---

## Error categories

- **Syntax / parse errors** - Missing brackets, commas, or quotes prevent the script from starting.
- **Runtime errors** - Code executes then crashes (for example, calling a method on undefined).
- **Device / ID errors** - Incorrect device IDs in `getDevice(...)` return no device object.
- **Logic errors** - Conditions or boolean logic (AND/OR) are incorrect, producing unexpected behavior.
- **Timer / event issues** - Duplicated handlers, infinite loops, or overly frequent triggers cause instability.

When an error occurs, the UI shows an error dialog with the stack trace and line number to help debugging.
<img src="/img/script-structure/script-page-error-window.png" alt="Script page error window"/>

---

## How to prevent script errors

- **Validate device IDs** - Confirm each ID exists and the device is reachable.
- **Guard against undefined** - Check objects and properties before use.
- **Keep logic explicit** - Prefer clear comparisons and named boolean variables over nested expressions.
- **Avoid duplicated listeners** - Ensure `init()` does not register the same handler multiple times.
- **Test incrementally** - Add logging and verify each step before adding complexity.

For more information, see the **[Troubleshooting](/docs/script-env/troubleshooting.md)** page.
