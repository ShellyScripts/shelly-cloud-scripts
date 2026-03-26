---
sidebar_position: 1
---

# Execution environment

In Shelly Control, scripts don’t run on the actual devices. They run in a secure cloud environment instead.

- The system gives the script a snapshot of all device states.
- The script processes this information and creates a list of commands in an output file.
- After the script finishes, the system sends those commands to the devices.

This setup keeps everything predictable, safe, and isolated, because scripts can’t directly control devices or access the system while they are running.

---

## Execution model

The execution process follows a strict and predictable sequence:

- The platform first gathers the current state of all devices and passes this information to the script as input.
- The script runs inside the cloud‑based Sandbox, where it analyzes and processes the provided device data.
- Based on its logic, the script creates a structured list of commands that should be carried out.
- When the script finishes, the system takes these generated commands and sends them to the appropriate devices.

Scripts never run on the devices themselves. They cannot request live data from devices while running, and they cannot directly change any device state. All interactions with devices happen only after the script has completed and the platform has processed the resulting command file.

---

## Controlled еxecution еnvironment

The scripting engine is built to make sure every script runs in a predictable, isolated, and secure environment. The Sandbox strictly controls what scripts are allowed to do, how long they can run, and how many system resources they can use. These limitations ensure that user‑created scripts cannot disrupt system processes, affect device performance, or compromise the stability of the platform.
