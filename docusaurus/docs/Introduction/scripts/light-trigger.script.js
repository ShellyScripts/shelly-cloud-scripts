var relay = Shelly.getDevice("x"); // Light

relay.setTriggerOnce("o1On");

relay.o1On = false;
