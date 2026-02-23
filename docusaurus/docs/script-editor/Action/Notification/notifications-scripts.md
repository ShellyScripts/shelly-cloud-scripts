---
sidebar_position: 2
---

# Using Notifications in scripts

In the script editor, you can add a notification as an action within your script logic. This allows your script to inform you when:

- `A condition is met`
- `A device changes state`
- `A custom rule triggers`
- `An error or unexpected value occurs`

### Best Practices

- Use **Push Notifications** for urgent or time‑sensitive events.
- Use **Activity Log entries** for routine or high‑frequency events.
- Combine notifications with Scenes or Alarms for better automation flows.
- Include clear and descriptive messages to make notifications easier to understand.

<!-- ![Script page add notification action](images/script-page-add-notification-action.png) -->

### Example - Pool door open

```js
var dwSensor = deviceFactory.getDevice("x"); // Pool door

function init() {
  dwSensor.setTriggerOnce("open");
}

function when() {
  return dwSensor.open; // optional
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("Greece: Pool door open");
  sceneUtils.sendEmailNotification("Greece: Pool door is open");
}
```

#### Summary

This script monitors a door sensor installed on the pool door and sends alerts whenever the door is opened. When the sensor reports an **open** event, the script sends both:

- push notification to your phone
- email message

This ensures that you are immediately informed about access to the pool area.

#### How it works

- **init()** - registers the trigger. The `init()` function runs only once - when the script starts.

```js
function init() {
  dwSensor.setTriggerOnce("open");
}
```

This registers a one time trigger that activates each time the sensor changes from **closed** to **open**. The trigger fires once per event and automatically resets, preventing repeated notifications while the door remains open

**when()** - condition check.
The when() acts as an additional condition filter: the block will run only if `dwSensor.open` evaluates to true at the moment the trigger fires.

```js
function when() {
  return dwSensor.open; // optional
}
```

The script works perfectly even without **when()** because:

- `setTriggerOnce("open")` already guarantees that the script triggers only when the door opens.
- `doBlock()` is automatically called when the trigger condition is met.

In this example, when() does not add new behavior, so it is optional.

**doBlock** – sends notifications
When the door opens, doBlock() sends two alerts:

```js
function doBlock() {
  sceneUtils.sendPhoneStandardNotification("Greece: Pool door open");
  sceneUtils.sendEmailNotification("Greece: Pool door is open");
}
```

- A push notification is delivered to your phone.
- An email notification is sent.
  Both messages clearly indicate that the pool door has been opened, providing immediate awareness and a record of the event.
