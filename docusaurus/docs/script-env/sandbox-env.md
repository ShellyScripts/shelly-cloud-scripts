---
sidebar_position: 2
---

# Sandbox

All scripts run inside a controlled Sandbox that ensures security, stability, and fair use of system resources. The Sandbox keeps scripts isolated from the system and applies strict rules that limit what a script can access or do.

---

## Environment restrictions

The following limitations apply to all scripts:

- **No filesystem access** - Scripts cannot read or write files in any way.
- **No network access** - Scripts cannot send requests or communicate with external services.
- **No external processes** - Scripts cannot start or interact with system processes or threads.
- **No direct device access** - Scripts cannot control devices while running; all actions are applied only after the script finishes.
- **Resource limits** - CPU time, memory usage, and execution behavior are restricted to keep scripts safe and predictable.
- **No dynamic code loading** - Scripts cannot load or generate code at runtime; features like import or runtime evaluation are not allowed.
- **No timers** - Script‑level timing functions are not supported.
- **No Promises** - Asynchronous features like Promise or async/await are not supported; scripts must run only in simple, synchronous mode.

---

## Automatic termination conditions

The Sandbox constantly monitors scripts to keep the system stable. A script is stopped automatically if it breaks any of the safety limits:

- **Execution time** - If a script runs longer than 100 ms (for example, due to an endless loop), it is stopped.
- **Memory usage** - If a script uses more memory than allowed, it is terminated.
- **Infinite loops or recursion** - Scripts that loop forever or recurse too deeply are stopped once they hit time or depth limits.
- **Excessive resource use** - If a script behaves unpredictably or tries to use too much CPU or memory, it is force‑stopped.
- **Script disabling** - If a script fails or violates Sandbox rules, it may be automatically disabled and will not run again until the user enables it manually.
