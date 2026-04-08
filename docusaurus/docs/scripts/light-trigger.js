var livingroomLight = Shelly.getDevice("x");
var bedroomLight = Shelly.getDevice("y");

Shelly.setTriggerOnce(bedroomLight, "o1On", () => livingroomLight.o1On = false);