---
sidebar_position: 3
id: nested-scene
title: What are Nested Scenes?
sidebar_label: Nested Scenes
---

A Nested Scene is a Scene that is called/controlled from a Script, instead of being triggered only by its own triggers. It lets you build automations in layers:

- **parent** - one automation that decides when something should happen.
- **child** - automation that runs and provides reusable actions.

<!-- ![Script page add nested scene](images/script-page-add-nested-scene.png) -->

This allows you to use scenes in the code. A variable for the scene is created.

```js
var bedtimeLightsOff = Shelly.getScene("x");
```

---

## More examples

- **[Motion and illuminance](https://docs.sp.infn.dev/examples/active-time/example-stove)**

## Creation through the UI

In the **Snippets** menu you select the **Nested scene** option. A dialog appears and you choose the scene you want to use.

<!-- <img src="/img/script-editor/script-page-add-nested-scene.png" alt="Script page add nested scene" width="600" /> -->
