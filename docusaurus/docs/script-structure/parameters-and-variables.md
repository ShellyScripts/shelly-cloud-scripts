---
sidebar_position: 3
---

# Parameters and variables

You can have `params` block. This is where the scene/script stores user-editable settings in one place. You can change the values ​​of the parameters, both in the script editor and in the UI.

<img src="/img/script-structure/template-scene-parameters.png" alt="Template scene - change parameters in UI" width="600" />

<!-- ![Template scene - change parameters in UI](images/template-scene-parameters.png) -->

When you create a **Template Scene** from the UI, the app generates a params object in the script editor:

```js
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

- **minTemp** and **maxTemp** are just named settings (labels) created by the template.
- You can reuse these same names anywhere in the script as params.minTemp and params.maxTemp instead of hard-coding numbers.

## Why they matter

Change the value once in params, and the whole script updates automatically.
The script then reads these values in `when()` and `doBlock()`.

**Variables** are used to store and reuse values.

- `Readability` - meaningful names make code easier to understand.
- `Reuse` - avoid repeating the same value/device ID many times.
- `State` - keep _memory_ (last temp, armed status, last run time).
- `Flexibility` - change one variable and the whole logic updates.
