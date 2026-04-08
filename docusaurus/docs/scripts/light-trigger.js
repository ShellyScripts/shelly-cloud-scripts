var livingroomLight = Shelly.getDevice("x");
var bedroomLight = Shelly.getDevice("x");

Shelly.setTriggerOnce(bedroomLight, "o1On", () => livingroomLight.o1On = false);