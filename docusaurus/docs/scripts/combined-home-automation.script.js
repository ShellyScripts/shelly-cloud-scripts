// - Morning routine at 07:00 on weekdays                                                                            
// - Night mode at 22:00 every day                                                                                   
// - Motion-based lighting only at night                                                                             
// - AC control based on temperature at any time                                                                     
// - Door security alert only at night with cooldown                                                                 
                                                                                                                       
var motionSensor  = Shelly.getDevice("x");                                    
var tempSensor    = Shelly.getDevice("y");                                       
var door          = Shelly.getDevice("z");                                                     
var lights        = Shelly.getDevice("m");    
var ac            = Shelly.getDevice("n");                                                        
var coffeeMachine = Shelly.getDevice("f");                                    
                                                                                                                       
var activeSchedule = null;                                                                                           
                                                                                                                       
// --- Handlers ---                                       
function handleMotion() {
    // Only control lights at night
    if (!Shelly.checkActiveTime({ start: "22:00", duration: "480", days: [1,2,3,4,5,6,7] })) {
        return;                                                                                                      
    }
    if (motionSensor.motion) {                                                                                       
        lights.on = true;                                                                                            
    } else if (motionSensor.noMotion) {
        lights.off = true;                                                                                           
    }                                                     
}                                                                                                                    
                                                            
function handleTemperature() {
    // AC runs at any time based on temperature
    if (tempSensor.temperature > 27) {                                                                               
        ac.on = true;
    } else {                                                                                                         
        ac.off = true;                                    
    }                                                                                                                
}
                                                                                                                       
function handleDoor() {                                   
    // Security alert only at night, 30s cooldown between alerts
    if (!Shelly.checkActiveTime({ start: "22:00", duration: "480", days: [1,2,3,4,5,6,7] })) {                       
        return;
    }                                                                                                                
    lights.on = true;                                     
    Shelly.sendPhoneAlertNotification("Door opened at night");
}                                                                                                                    
  
function handleMorningRoutine() {                                                                                    
    lights.on = true;                                     
    coffeeMachine.on = true;                                                                                         
    ac.off = true;                                        
}

function handleNightMode() {                                                                                         
    coffeeMachine.off = true;
    ac.off = true;                                                                                                   
    lights.off = true;                                    
}

// --- Triggers ---

function init() {                                                                                                    
    Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleMotion);
    Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);                                    
    Shelly.setTriggerWithHoldOff(door, "open == true", 30, handleDoor);                                              
}                                                                                                                    
                                                                                                                    
// Schedules share when()/doBlock()                                          
function when() {                                         
    if (Shelly.checkSchedule("07:00", [1,2,3,4,5])) {                                                                
        activeSchedule = "morning";                       
        return true;                                                                                                 
    }                                                                                                                
    if (Shelly.checkSchedule("22:00", [1,2,3,4,5,6,7])) {
        activeSchedule = "night";                                                                                    
        return true;                                      
    }
    return false;                                                                                                    
}
                                                                                                                    
function doBlock() {                                      
    if (activeSchedule === "morning") {
        handleMorningRoutine();
    } else if (activeSchedule === "night") {
        handleNightMode();
    }
    activeSchedule = null;
}
