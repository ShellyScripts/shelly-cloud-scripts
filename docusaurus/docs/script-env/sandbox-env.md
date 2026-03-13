---
sidebar_position: 2
---

# Sandbox

All scripts execute inside a strictly controlled Sandbox designed to ensure security, stability, and resource fairness. The Sandbox isolates scripts from the underlying system and enforces a set of restrictions that limit what a script can access or perform.

## Environment Restrictions

The following limitations apply to all scripts:

- **No filesystem access** -
  Scripts cannot read, write, or modify files in any form.

- **No network access** -
  Scripts cannot send HTTP requests, open sockets, or communicate with external services.

- **No access to external processes** -
  Scripts cannot manage or interact with system processes or threads.

- **No direct device access** -
  Scripts cannot communicate with devices during execution. All device interactions occur only through the generated command file after execution ends.

- **Resource usage limits** -
  The Sandbox enforces strict limits on CPU time, memory consumption, and execution behavior.
  These restrictions ensure that scripts remain deterministic, safe, and isolated from the system and external environment.

- **No dynamic code loading** -
  Scripts cannot load, import, evaluate, or generate executable code at runtime. Features such as _import{}_ or any mechanism that introduces new code during execution are strictly prohibited to ensure secure behavior.

## Automatic Termination Conditions

To maintain system stability and prevent mistreatment, the Sandbox continuously monitors script behavior. A script will be automatically terminated if it violates any of the enforced limits:

- **Execution time limit** -
  If a script exceeds the maximum allowed execution time (100 ms) - for example, due to an infinite loop or excessively long computation - the Sandbox immediately stops its execution.

- **Memory usage limit** -
  If a script allocates more memory than the permitted threshold, the Sandbox terminates it to prevent resource exhaustion.

- **Infinite loops and infinite recursion** -
  Scripts that enter infinite loops or infinite recursive calls are automatically detected and terminated once they exceed the execution time or recursion depth limits.

- **Uncontrolled or excessive resource consumption** -
  If a script behaves unpredictably, attempts to consume more CPU or memory, or otherwise exceeds safe operational boundaries, the Sandbox forcibly terminates it.

- **Script disabling** -
  If a script fails only once, violates Sandbox restrictions, or behaves in a way that threatens system stability, the platform may automatically disable it. A disabled script will not run again until manually re‑enabled by the user. This mechanism prevents problematic scripts from repeatedly causing failures or consuming resources.
