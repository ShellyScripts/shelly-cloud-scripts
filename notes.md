### Manual with AI

![Open Scene assistant](Images/open-scene-ai-assistant.png)

When you press the _AI_ button a chat opens.

![Scene assistant](Images/scene-assistant.png){ width:50% }

The Scene Assistant helps you build a scene by turning your idea into the same 3 blocks:

- WHEN (conditions)
- DO (actions)
- You can make edits at any time

#### How it works

You have 3 options:

- `Create a new scene` - the AI helps you create a fully working scene while giving you detailed explanations of each step of the creation process.
- `Edit an existing scene` - you provide the name of the scene you want to edit, and the AI will help you with that.
- `Direct command`

#### Create a new scene

You describe the automation (When motion is detected, turn on hallway light for 2 min). It suggests the needed conditions (time/device/sensor state) and actions (turn on/off, set level, run sequence).

For a faster work use the suggestions from the assistant. It gives you clear descriptions and asks you if you want to modify something.

![alt text](Images/create-scene-ai-1.png)
![alt text](image-3.png)
![alt text](image-4.png)
![Scene is ready](Images/scene-is-ready.png){ width: 50% }

Finally, it gives you the completed scene parts. In this case are

- Room;
- Name;
- Active time;

You can confirm or modify the generated automation.

When you confirm a modal is showed that indicates that the scene is loading.
![Scene is created](Images/scene-is-created.png)

After than, the scene appears in your scenes collection and it looks and behaves like the others.

![Scene AI parameters](Images/scene-ai-parameters.png){ width: 50% }

#### Edit an existing scene

![Edit scene with AI](Images/edit-scene-ai-1.png){ width: 50% }

After providing the scene name, the chatbot infers what the scene is used for.

**Example scene** - Weekday TV and AC Schedule
**Summary**

When

- Every weekday at 6:00 am (activates scene) OR Every weekday at 3:30 pm (activates scene)

Do

- Turn TV on
- Turn Air conditioner on

Then the AI asks you what you want to change in the scene.

![Edit scene with AI](Images/edit-scene-ai-2.png){ width: 50% }
![Edit scene with AI](Images/edit-scene-ai-3.png){ width: 50% }
![Edit scene with AI](Images/edit-scene-ai-4.png){ width: 50% }

After you have made your edits, he summarizes the action in the scene and asks you if you are happy with the change.

The difference in the scene is that instead of activating at 6:00 am, it happens at 7:00 am. In addition, his TV was set to stay on for 5 minutes.

![Edit scene with AI](Images/edit-scene-ai-5.png){ width: 50% }

AI asks you if you want to change the given scene settings or keep them as they are.
When you press _Confirm_, the changes are applied and the scene behaves differently from its initial state.
If you press _Modify_, you tell the AI what you would like to change. After you have made your changes, you will be asked again if you want to save them or continue editing.

#### Direct command

A Direct command lets you control a device immediately from the chat, without creating or editing a Scene. It is meant for quick, one-time actions. You select a device (or group), pick the action and confirm.

Typical actions

- On / Off, Toggle
- Set level (dimmers / RGB lights)

> ⚠️ To be controlled, the device must be online.
> ⭐ Key difference vs Scene: no trigger/conditions; it runs now.
> ✏️ When you tap **New Chat**, the current chat is cleared and a blank screen for a new chat is displayed.

--------- GLOBAL VARIABLES ----------

### Global variable

Creates a named value which is used to _store state_ or _reuse value_

Global variables are persistent values that the script can save and reuse (even after reboot). These variables can have 1 of the 2 types:

| Type | Description                                             |
| ---- | ------------------------------------------------------- |
| Get  | Reads the saved value (loads it into your script logic) |
| Set  | Writes/Updates the value                                |

The variable has a name and is added to a block.

If the type is _Get_ it can be used in:

- When
- Do
- Else

If the type is _Set_ you add a value to the variable. If no value is entered, the variable is _undefined_

Variables with type _Set_ can be used in:

- Init
- When
- Do
- Else

When a variable is first defined, by default it is initialized in the _init_ block
