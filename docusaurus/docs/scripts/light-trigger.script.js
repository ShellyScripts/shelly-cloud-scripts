var relay = Shelly.getDevice("x"); // Light

Shelly.setTriggerOnce(relay, "o1On", () => {
    relay.o1On = false;
});

