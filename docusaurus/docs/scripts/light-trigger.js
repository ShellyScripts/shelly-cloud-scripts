var relayLight = Shelly.getDevice("x"); // Light

Shelly.setTriggerOnce(relayLight, "o1On", () => relayLight.o1On = false);