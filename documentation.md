# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

("The script you provided is invalid.") - Script can’t be parsed/compiled (syntax/structure error). It won’t start.

```javascript
if (temp > 25   // closing bracket is missing
{
  ac.on = true;
}
```

("A required device with id '${deviceId}' is missing.") - A referenced deviceId isn’t found/paired/accessible; automation can’t bind to it.

```javascript
deviceFactory.getDevice("BAD_ID_123");
```

("Device command '${deviceName}.${field}' is invalid.") - You tried to write a non-existent/unsupported field (e.g., deviceName.field).

```javascript
ac.power = 1; // trying to command a field that doesn’t exist
```

("Device check '${deviceName}.${field}' is invalid.") - You tried to read/check a non-existent/unsupported field in when().

```javascript
return tempSensor.tempC > 25; // field name wrong; should be temperature
```

("Field '${deviceName}.${field}' is read-only and cannot be used in a command.") - Field is status-only; can’t be assigned (command).

```javascript
ac.temperature = 23; // status field, not commandable
```

("Field '${deviceName}.${field}' is write-only and cannot be used in a check.") - Field can be set but not read back; can’t be used in conditions.

_Checking a command field in when() instead of using a trigger/event._

("Type mismatch for assignment '${deviceName}.${field}': expected ${expectedType} but got ${actualType}.") - Wrong data type assigned (e.g., string instead of boolean/number).

```javascript
ac.on = "true"; // string - expected boolean
```

("Utility command '${method}' does not exist.") - Utility method name doesn’t exist (typo/unsupported).

```javascript
sceneUtils.setActiveTimes(...)  // typo; method name wrong; should be setActiveTime
```

("DeviceTrigger declaration '${deviceName}.${method}' does not exist.") - Trigger method in init() is invalid/unknown.

```javascript
tempSensor.setTriggerOnce("temperature > 25"); // method not supported on that object
```

("Invalid check '${field}' in trigger declaration '${deviceName}.${method}'.") - Trigger references an invalid field for that trigger type.

```javascript
tempSensor.setRepeatedTrigger("on == true"); // temp sensor has no “on”
```

("Scene device commands exceed the max limit: ${commands}/${limit}") - You exceeded the max allowed device commands in one scene/script.

_One scene sets On/Off/brightness for too many devices (e.g., 60+) in one run._

("Error during js run: ") - Runtime error while executing (undefined, null, exception). Script stops/fails.

```javascript
return tempSensor.temperature.toFixed(1) > 25; // when temperature is null -> exception
```

("Failed to convert scene") - Scene -> script conversion couldn’t map something unsupported.

_Scene uses UI-only features (some notifications/solar logic) that can’t map to script._

("DeviceTrigger set in init is different from when block") - Trigger configured in init() doesn’t match logic expected in when().

init() triggers

```javascript
temperature > 25;
```

but when() checks

```javascript
humidity > 70;
```

("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them."); - Sunrise/sunset (solar) conditions require Premium.

_Adding a Solar condition on a non-Premium account._

# Scripting execution environment

## Overview

The scripting functionality in Shelly Control operates within a fully isolated cloud‑based JavaScript Sandbox environment. Scripts are never executed on the physical devices themselves. Instead, the platform provides the script with a complete snapshot of the current state of all devices. After processing this data, the script produces an output file containing a list of commands that must be executed. Once the script finishes running, these commands are delivered to the respective devices by the system.
This model ensures predictable behavior, strict isolation, and a secure execution flow that prevents scripts from directly interacting with devices or the underlying infrastructure during runtime.

## Execution Model

The execution process follows a controlled and deterministic sequence:

- The platform collects the current state of all devices and provides it to the script as input.
- The script runs in the cloud Sandbox and processes the provided state data.
- The script generates a structured set of commands based on its logic.
- After execution completes, the system sends the generated commands to the devices.
- At no point during execution does the script have direct access to devices or device APIs.

Scripts do not run on devices, cannot query devices during execution, and cannot modify device state directly. All device interactions occur only after the script has completed and the command file has been processed by the platform.

## Sandbox Environment

All scripts execute inside a strictly controlled Sandbox designed to ensure security, stability, and resource fairness. The Sandbox isolates scripts from the underlying system and enforces a set of restrictions that limit what a script can access or perform.

### Environment Restrictions

The following limitations apply to all scripts:

- **No filesystem access**
  Scripts cannot read, write, or modify files in any form.

- **No network access**
  Scripts cannot send HTTP requests, open sockets, or communicate with external services.

- **No access to external processes**
  Scripts cannot manage or interact with system processes or threads.

- **No direct device access**
  Scripts cannot communicate with devices during execution. All device interactions occur only through the generated command file after execution ends.

- **Resource usage limits**
  The Sandbox enforces strict limits on CPU time, memory consumption, and execution behavior.
  These restrictions ensure that scripts remain deterministic, safe, and isolated from the system and external environment.

- **No dynamic code loading**
  Scripts cannot load, import, evaluate, or generate executable code at runtime. Features such as _import{}_ or any mechanism that introduces new code during execution are strictly prohibited to ensure secure behavior.

### Automatic Termination Conditions

To maintain system stability and prevent mistreatment, the Sandbox continuously monitors script behavior. A script will be automatically terminated if it violates any of the enforced limits:

- **Execution Time Limit**
  If a script exceeds the maximum allowed execution time (100 ms) - for example, due to an infinite loop or excessively long computation - the Sandbox immediately stops its execution.

- **Memory Usage Limit**
  If a script allocates more memory than the permitted threshold, the Sandbox terminates it to prevent resource exhaustion.

- **Infinite Loops and Infinite Recursion**
  Scripts that enter infinite loops or infinite recursive calls are automatically detected and terminated once they exceed the execution time or recursion depth limits.

- **Uncontrolled or Excessive Resource Consumption**
  If a script behaves unpredictably, attempts to consume more CPU or memory, or otherwise exceeds safe operational boundaries, the Sandbox forcibly terminates it.

- **Script Disabling**
  If a script fails only once, violates Sandbox restrictions, or behaves in a way that threatens system stability, the platform may automatically disable it. A disabled script will not run again until manually re‑enabled by the user. This mechanism prevents problematic scripts from repeatedly causing failures or consuming resources.

### Controlled Execution Environment

The scripting engine is designed to ensure that all scripts run in a predictable, isolated, and secure environment. The Sandbox enforces strict boundaries around what scripts can do, how long they can run, and how many resources they can consume. This guarantees that user‑defined logic cannot interfere with system operations, device performance, or platform stability.

#

#
