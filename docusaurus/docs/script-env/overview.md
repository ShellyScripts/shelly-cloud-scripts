---
sidebar_position: 1
---

# Script Execution Environment

The script functionality in Shelly Control operates within a fully isolated cloud‑based JavaScript Sandbox environment. Scripts are never executed on the physical devices themselves. Instead, the platform provides the script with a complete snapshot of the current state of all devices. After processing this data, the script produces an output file containing a list of commands that must be executed. Once the script finishes running, these commands are delivered to the respective devices by the system.
This model ensures predictable behavior, strict isolation, and a secure execution flow that prevents scripts from directly interacting with devices or the underlying infrastructure during runtime.

## Execution Model

The execution process follows a controlled and deterministic sequence:

- The platform collects the current state of all devices and provides it to the script as input.
- The script runs in the cloud Sandbox and processes the provided state data.
- The script generates a structured set of commands based on its logic.
- After execution completes, the system sends the generated commands to the devices.
- At no point during execution does the script have direct access to devices or device APIs.

Scripts do not run on devices, cannot query devices during execution, and cannot modify device state directly. All device interactions occur only after the script has completed and the command file has been processed by the platform.

## Controlled Execution Environment

The scripting engine is designed to ensure that all scripts run in a predictable, isolated, and secure environment. The Sandbox enforces strict boundaries around what scripts can do, how long they can run, and how many resources they can consume. This guarantees that user‑defined logic cannot interfere with system operations, device performance, or platform stability.
