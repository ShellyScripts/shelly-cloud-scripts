var relay = Shelly.getDevice("x"); // Light

function init() {
  relay.setTriggerOnce("o1On");
}

function doBlock() {
  relay.o1On = false;
}
