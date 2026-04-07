---
sidebar_position: 2
id: errors
title: Common Errors
sidebar_label: Errors
---

## Error categories

Here are the errors that appear when a script is invalid. All errors are shown when the scene is saved.

### Syntax / parse errors

Missing brackets, commas, or quotes prevent the script from starting.

<!-- prettier-ignore-start -->

```js
INVALID_SCRIPT("The script you provided is invalid.");

UNSUPPORTED_SYNTAX("'${feature}' is not allowed in scripts. Use Shelly triggers and scheduling methods instead.");

FAILED_TO_CONVERT_SCENE("Failed to convert scene");
```

<!-- prettier-ignore-end -->

### Runtime errors

Code executes then crashes (for example, calling a method on undefined).

<!-- prettier-ignore-start -->

```js
JS_RUN_FAILED("Error during js run: ");

UNINITIALIZED_GLOBAL("Global variable '${variableName}' is used but never initialized. Add 'global.${variableName} = <value>;' before using it.");

COMMAND_TYPE_MISMATCH("Type mismatch for assignment '${deviceName}.${field}': expected ${expectedType} but got ${actualType}.");
```

<!-- prettier-ignore-end -->

### Device / ID errors

Incorrect device IDs in `getDevice(...)` return no device object.

<!-- prettier-ignore-start -->

```js
MISSING_DEVICE("A required device with id '${deviceId}' is missing.");

INVALID_DEVICE_COMMAND("Device command '${deviceName}.${field}' is invalid.");

INVALID_DEVICE_CHECK("Device check '${deviceName}.${field}' is invalid.");

READ_ONLY_FIELD_COMMAND("Field '${deviceName}.${field}' is read-only and cannot be used in a command.");

WRITE_ONLY_FIELD_CHECK("Field '${deviceName}.${field}' is write-only and cannot be used in a check.");

TOO_MANY_COMMANDS("Scene device commands exceed the max limit: ${commands}/${limit}");
```

<!-- prettier-ignore-end -->

### Logic errors

Conditions or boolean logic (AND/OR) are incorrect, producing unexpected behavior.

<!-- prettier-ignore-start -->

```js
SCRIPT_HAS_NO_TRIGGERS_OR_ACTIONS("The script must have at least one trigger and one action.");

SCRIPT_HAS_NO_TRIGGERS("The script has actions but is missing triggers. Please add at least one trigger.");

SCRIPT_HAS_NO_ACTIONS("The script has triggers but is missing actions. Please add at least one action.");

TRIGGER_MISMATCH("DeviceTrigger set in init is different from when block");
```

<!-- prettier-ignore-end -->

### Timer / event issues

Duplicated handlers, infinite loops, or overly frequent triggers cause instability.

<!-- prettier-ignore-start -->

```js
INVALID_TRIGGER_DECLARATION("DeviceTrigger declaration '${deviceName}.${method}' does not exist.");

INVALID_TRIGGER_CHECK("Invalid check '${field}' in trigger declaration '${deviceName}.${method}'.");

SOLAR_TRIGGER_PREMIUM_FEATURE("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them.");
```

<!-- prettier-ignore-end -->

### Utility / helper method errors

<!-- prettier-ignore-start -->

```js
INVALID_UTILITY_COMMAND("Utility command '${method}' does not exist.");

INVALID_UTILITY_CHECK("Utility command '${method}' does not exist.");
```

<!-- prettier-ignore-end -->

When an error occurs, the UI shows an error dialog with the stack trace and line number to help debugging.

## How to prevent script errors

- **Validate device IDs** - Confirm each ID exists and the device is reachable.
- **Guard against undefined** - Check objects and properties before use.
- **Keep logic explicit** - Prefer clear comparisons and named boolean variables over nested expressions.
- **Avoid duplicated listeners** - Ensure that the same handler is not registered multiple times.
- **Test incrementally** - Add logging and verify each step before adding complexity.

For more information, see the **[Troubleshooting](https://docs.sp.infn.dev/appendix/troubleshooting/overview)** page.
