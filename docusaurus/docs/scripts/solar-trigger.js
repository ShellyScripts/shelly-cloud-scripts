var blind = Shelly.getDevice("x");

Shelly.setSolarTrigger({ event: "sunrise", direction: "before", time: "06:35" }, () => blind.open = true);