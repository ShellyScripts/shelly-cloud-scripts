var homeaway = Virtual.getDevice("x_200");
var ac = Shelly.getDevice("y"); 

Shelly.setTriggerOnce(homeaway, "atHome == false", () => ac.off = true);