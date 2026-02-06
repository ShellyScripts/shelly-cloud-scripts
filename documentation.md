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
