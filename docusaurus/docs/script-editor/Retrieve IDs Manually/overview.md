---
sidebar_position: 1
---

# Retrieving the IDs manually

Sometimes you need IDs for scripts or advanced integrations. You can get them directly from the app/device screens without any tools.

What IDs you may need:

- **Device ID** - string

```javascript
deviceFactory.getDevice("x");
```

- **Group ID** - integer

```javascript
deviceFactory.getGroup(1);
```

- **Scene ID** - string

```javascript
sceneFactory.getScene("x");
```
