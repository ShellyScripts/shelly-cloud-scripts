var blind = Shelly.getDevice("x");

Shelly.setSolarTrigger({ event: "sunrise", direction: "after", time: "01:30" }, () => blind.open = true);