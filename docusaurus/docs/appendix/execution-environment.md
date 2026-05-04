---
sidebar_position: 7
---

# Execution environment

In Shelly Control, scripts don’t run on the actual devices. They run in a secure cloud environment instead.

- The system gives the script a snapshot of all device states.
- The script processes this information and creates a list of commands in an output file.
- After the script finishes, the system sends those commands to the devices.

This setup keeps everything predictable, safe and isolated, because scripts can’t directly control devices or access the system while they are running.

## Execution model

The execution process follows a strict and predictable sequence:

- The platform first gathers the current state of all devices and passes this information to the script as input.
- The script runs inside the cloud‑based Sandbox, where it analyzes and processes the provided device data.
- Based on its logic, the script creates a structured list of commands that should be carried out.
- When the script finishes, the system takes these generated commands and sends them to the appropriate devices.

Scripts never run on the devices themselves. They cannot request live data from devices while running and they cannot directly change any device state. All interactions with devices happen only after the script has completed and the platform has processed the resulting command file.

## Controlled execution environment

The scripting engine is built to make sure every script runs in a predictable, isolated and secure environment. The Sandbox strictly controls what scripts are allowed to do, how long they can run and how many system resources they can use. These limitations ensure that user‑created scripts cannot disrupt system processes, affect device performance or compromise the stability of the platform.

## Sandbox

All scripts run inside a controlled Sandbox that ensures security, stability and fair use of system resources. The Sandbox keeps scripts isolated from the system and applies strict rules that limit what a script can access or do.

## Environment restrictions

The following limitations apply to all scripts:

- **No filesystem access** - Scripts cannot read or write files in any way.
- **No network access** - Scripts cannot send requests or communicate with external services.
- **No external processes** - Scripts cannot start or interact with system processes or threads.
- **No direct device access** - Scripts cannot control devices while running; all actions are applied only after the script finishes.
- **Resource limits** - CPU time, memory usage and execution behavior are restricted to keep scripts safe and predictable.
- **No dynamic code loading** - Scripts cannot load or generate code at runtime; features like import or runtime evaluation are not allowed.
- **No timers** - Script‑level timing functions are not supported.
- **Asynchronous features** - They are not supported. Scripts must run fully synchronously. The only exception is the event handlers of triggers, which are executed when their events occur.

**Unsupported asynchronous mechanisms include:**

- **Promises** - Including `.then()`, `.catch()` and any async/await‑like patterns.
- **Callbacks** with deferred execution.
- **Delayed** or **scheduled** execution.
- **Parallel** or **background** tasks.

## Automatic termination conditions

The Sandbox constantly monitors scripts to keep the system stable. A script is stopped automatically if it breaks any of the safety limits:

- **Execution time** - If a script runs longer than 100 ms (for example, due to an endless loop), it is stopped.
- **Memory usage** - If a script uses more memory than allowed, it is terminated.
- **Infinite loops** - Scripts are stopped automatically if they run in an endless loop and exceed the allowed execution time.
- **Recursion limits** - Scripts that recurse too deeply are terminated once they reach the maximum recursion depth.

:::warning
If a script fails or violates Sandbox rules, it may be automatically disabled and will not run again until the user enables it manually.
:::

## Input-Script-Output execution flow

A visual example showing how Shelly provides input data to a script, how the script processes it inside the Sandbox and how the resulting output JSON defines the actions and triggers that the system will execute.

<img src="/img/execution-environment/input-script-output.png" alt="Input, script and output" width="1000" />
