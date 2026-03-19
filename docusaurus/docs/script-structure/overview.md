---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script structure
---

---

Script structure is designed to be more direct, readable, and intuitive. Instead of separating logic into predefined functions like `init()`, `when()`, and `doBlock()`, scripts now execute from top to bottom just like standard **JavaScript**.

You begin by declaring devices, thresholds, time windows, and any custom state you need. Triggers are registered at the top as well, keeping all configuration in one place.

Once the setup is defined, the logic is checked in **if** and **else blocks**. Conditions are expressed inline, and actions follow immediately, making the script easier to understand. This structure helps you focus on the actual automation logic rather than on specific functions.

:::note
If you want to see how the function‑based structure looks like, you can visit this **[page](https://docs.sp.infn.dev/appendix/script-structure)**.
:::

---

## Configuration

Scripts begin with the following elements, which define the behavior, logic, and execution conditions:

- **Devices** - The hardware or virtual components the script interacts with or monitors.
- **Threshold values** - Numeric limits that determine when certain actions or alerts should be triggered.
- **Time windows** - Specific periods during which rules, checks, or automated actions are active.
- **Custom state variables** - User‑defined variables used to store states or track conditions.
- **Global variables** - Shared values accessible from all scripts for consistent configuration.
- **Triggers** - Events that initiate script execution.

---

See the different types of syntax for the script structure **[here](https://docs.sp.infn.dev/appendix/script-structure-syntax)**.

---
