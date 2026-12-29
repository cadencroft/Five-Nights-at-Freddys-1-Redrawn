//  ====================================================================================
//* ASSET LOADING
//  ====================================================================================

const assets = {
    leftDoorButton: {
        on:             "assets/images/office/buttons/left-door-button-on.png",
        off:            "assets/images/office/buttons/left-door-button-off.png"
    },

    leftLightButton: {
        on:             "assets/images/office/buttons/left-light-button-on.png",
        off:            "assets/images/office/buttons/left-light-button-off.png"
    },

    rightDoorButton: {
        on:             "assets/images/office/buttons/right-door-button-on.png",
        off:            "assets/images/office/buttons/right-door-button-off.png"
    },

    rightLightButton: {
        on:             "assets/images/office/buttons/right-light-button-on.png",
        off:            "assets/images/office/buttons/right-light-button-off.png"
    },

    monitorFrames: [
                        "assets/images/monitor/animation/monitor-frame0.png",
                        "assets/images/monitor/animation/monitor-frame1.png",
                        "assets/images/monitor/animation/monitor-frame2.png",
                        "assets/images/monitor/animation/monitor-frame3.png",
                        "assets/images/monitor/animation/monitor-frame4.png",
                        "assets/images/monitor/animation/monitor-frame5.png",
                        "assets/images/monitor/animation/monitor-frame6.png",
                        "assets/images/monitor/animation/monitor-frame7.png",
                        "assets/images/monitor/animation/monitor-frame8.png",
                        "assets/images/monitor/animation/monitor-frame9.png"
    ],

    nightText: {
        1:              "assets/images/shared/text/night1-text.png",
        2:              "assets/images/shared/text/night2-text.png",
        3:              "assets/images/shared/text/night3-text.png",
        4:              "assets/images/shared/text/night4-text.png",
        5:              "assets/images/shared/text/night5-text.png"
    },

    timeText:{
        12:             "assets/images/office/ui/time-12am-text.png",
         1:             "assets/images/office/ui/time-1am-text.png",
         2:             "assets/images/office/ui/time-2am-text.png",
         3:             "assets/images/office/ui/time-3am-text.png",
         4:             "assets/images/office/ui/time-4am-text.png",
         5:             "assets/images/office/ui/time-5am-text.png",
         6:             "assets/images/office/ui/time-6am-text.png",
    },

    animatronicJumpscares: {
        freddy:         "assets/images/animatronics/freddy/freddy-head.png",
        chica:          "assets/images/animatronics/chica/chica-head.png",
        bonnie:         "assets/images/animatronics/bonnie/bonnie-head.png",
    },

    usageBars: {
        1:              "assets/images/office/ui/usage-bars-1.png",
        2:              "assets/images/office/ui/usage-bars-2.png",
        3:              "assets/images/office/ui/usage-bars-3.png",
        4:              "assets/images/office/ui/usage-bars-4.png"

    }


};

// ====================================================================================
// * GAME STATE VARIABLES
// ====================================================================================

const gameState = {

    currentScreen:                  "title",        // title | nightSelect | options | gameWorld | nightComplete | gameOver
    currentNight:                    1,             // 1 | 2 | 3 | 4 | 5
    highestNightReached:             1,             // 1 | 2 | 3 | 4 | 5

    currentHour:                    12,             // 12 | 1 | 2 | 3 | 4 | 5 | 6
    gameRunning:                    false,          // true | false

    powerUsage:                     1,              // 1 | 2 | 3 | 4
    powerRemaining:                 99.9,             // 99.9 | 98 | ... | 2 | 1 | 0

    leftDoorState:                  "open",         // open | closed
    rightDoorState:                 "open",         // open | closed

    leftLightState:                 "off",          // off | on
    rightLightState:                "off",          // off | on

    testBonnieAppearance:           "off",          // off | on     //TODO REMOVE LATER
    testChicaAppearance:            "off",          // off | on     //TODO REMOVE LATER 
    prankJumpscareEnabled:          false,          // true | false //TODO REMOVE LATER 

    monitorStatus:                  "down",         // down | up
    monitorAnimationState:          "finished",     // finished | inProgress
    mouseInMonitorButtonHitbox:     "no",           // no | yes

    currentCamera:                  "1a",            // 1a | 1b | 1c | 2a | 2b | 3 | 4a | 4b | 5 | 6 | 7

    // Variables for the game clock
    lastFrameTime:                  0,

    // Inner dictionary that holds all the animatronic info
    animatronics: {
        bonnie: {
            location: "1a",
            aiLevel: 0,
            isMoving: false,
            movementTimer: 0
        },

        chica: {
            location: "1a",
            aiLevel: 0,
            isMoving: false
        },

        foxy: {
            location: "1c",
            aiLevel: 0,
            isMoving: false
        },

        freddy: {
            location: "1a",
            aiLevel: 0,
            isMoving: false
        }
    }
}

const gameConfiguration = {

    hourLengthInSeconds:            60,

    // Usage 1 drains 0.1% per second, Usage 2 drains 0.2% per second, etc.
    powerDrainRatesPerSecond: {
        1: 0.1,
        2: 0.2,
        3: 0.3,
        4: 0.4
    },

    animatronicAILevels : {
        1: {
            bonnie:  1,
            chica:   1,
            foxy:    0,
            freddy:  0
            
        },

        2: {
            bonnie:  3,
            chica:   1,
            foxy:    1,
            freddy:  0
        },

        3: {
            bonnie:  0,
            chica:   5,
            foxy:    2,
            freddy:  1
            
        },

        4: {
            bonnie:  2,
            chica:   4,
            foxy:    6,
            freddy:  1
            
        },

        5: {
            bonnie:  5,
            chica:   7,
            foxy:    5,
            freddy:  3
            
        },
    }
}

//  ====================================================================================
//* HTML ELEMENT REFERENCES
//  ====================================================================================

const elements = {

    fadeBlackScreen:            document.getElementById("fade-black-screen"),

    fadeBlackScreenNightText:   document.getElementById("fade-black-screen-night-text"),
    time1200amText:             document.getElementById("time-1200am-text"),

    titleScreen:                document.getElementById("title-screen"),
    playButton:                 document.getElementById("play-button"),
    optionsButton:              document.getElementById("options-button"),

    optionsMenu:                document.getElementById("options-menu"),
    optionsMenuBackText:        document.getElementById("options-menu-back-text"),

    nightSelectScreen:          document.getElementById("night-select-screen"),
    nightSelectNight1Text:      document.getElementById("night-select-night-1-text"),
    nightSelectNight2Text:      document.getElementById("night-select-night-2-text"),
    nightSelectNight3Text:      document.getElementById("night-select-night-3-text"),
    nightSelectNight4Text:      document.getElementById("night-select-night-4-text"),
    nightSelectNight5Text:      document.getElementById("night-select-night-5-text"),
    nightSelectBackText:        document.getElementById("night-select-back-text"),

    userInterface:              document.getElementById("user-interface"),
    gameTimeText:               document.getElementById("game-time-text"),
    gameNightText:              document.getElementById("game-night-text"),
    gameUsageBars:              document.getElementById("game-usage-bars"),
    gamePowerRemaining:         document.getElementById("game-power-remaining"),
    


    gameWorld:                  document.getElementById("game-world"),
    leftDoorButton:             document.getElementById("left-door-button"),
    leftLightButton:            document.getElementById("left-light-button"),
    leftDoor:                   document.getElementById("left-door"),
    leftDoorwayLight:           document.getElementById("left-doorway-light"),
    leftWindowLight:            document.getElementById("left-window-light"),
    leftDoorwayBonnie:          document.getElementById("left-doorway-bonnie"),
    leftWindowBonnie:           document.getElementById("left-window-bonnie"),

    rightDoorButton:            document.getElementById("right-door-button"),
    rightLightButton:           document.getElementById("right-light-button"),
    rightDoor:                  document.getElementById("right-door"),
    rightDoorwayLight:          document.getElementById("right-doorway-light"),
    rightWindowLight:           document.getElementById("right-window-light"),
    rightWindowChica:           document.getElementById("right-window-chica"),

    monitorUI:                  document.getElementById("monitor-ui"),
    monitorButton:              document.getElementById("monitor-button"),
    monitorButtonHitbox:        document.getElementById("monitor-button-hitbox"),
    monitorAnimation:           document.getElementById("monitor-animation"),
    
    cameraUI:                   document.getElementById("camera-ui"),
    cameraMap:                  document.getElementById("camera-map"),
    recordingLight:             document.getElementById("recording-light"),
    cameraOutline:              document.getElementById("camera-outline"),
    cameraButtonsDiv:           document.getElementById("camera-buttons-div"),
    cam1aButton:                document.getElementById("cam-1a-button"),
    cam1bButton:                document.getElementById("cam-1b-button"),
    cam1cButton:                document.getElementById("cam-1c-button"),
    cam2aButton:                document.getElementById("cam-2a-button"),
    cam2bButton:                document.getElementById("cam-2b-button"),
    cam3Button:                 document.getElementById("cam-3-button"),
    cam4aButton:                document.getElementById("cam-4a-button"),
    cam4bButton:                document.getElementById("cam-4b-button"),
    cam5Button:                 document.getElementById("cam-5-button"),
    cam6Button:                 document.getElementById("cam-6-button"),
    cam7Button:                 document.getElementById("cam-7-button"),
    cameraBackground:           document.getElementById("camera-background"),
    roomNameText:               document.getElementById("room-name-text"),
    cameraMapSmallYouText:      document.getElementById("camera-map-small-you-text"),
    cameraMapBigYouText:        document.getElementById("camera-map-big-you-text"),

    cameraBonnie:               document.getElementById("camera-bonnie"),
    cameraChica:               document.getElementById("camera-chica"),
    cameraFreddy:               document.getElementById("camera-freddy"),

    nightCompleteScreen:        document.getElementById("night-complete-screen"),
    gameOverScreen:             document.getElementById("game-over-screen"),

    jumpscareImage:             document.getElementById("jumpscare-image")
}

//  ====================================================================================
//* ELEMENT DICTIONARIES
//  ====================================================================================

const screens = {
    title:                  elements.titleScreen,
    options:                elements.optionsMenu,
    nightSelect:            elements.nightSelectScreen,
    gameWorld:              elements.gameWorld,
    nightComplete:          elements.nightCompleteScreen,
    gameOver:               elements.gameOverScreen
}

const nightButtons = {
    1:                      elements.nightSelectNight1Text,
    2:                      elements.nightSelectNight2Text,
    3:                      elements.nightSelectNight3Text,
    4:                      elements.nightSelectNight4Text,
    5:                      elements.nightSelectNight5Text,
}

const cameraRoomNames = {
    "1a":                   "Show Stage",
    "1b":                   "Dining Area",
    "1c":                   "Pirate Cove",
    "2a":                   "West Hall",
    "2b":                   "West Hall Corner",
    "3":                    "Supply Closet",
    "4a":                   "East Hall",
    "4b":                   "East Hall Corner",
    "5":                    "Backstage",
    "6":                    "Kitchen",
    "7":                    "Restrooms"
}

// This dictionary holds each animatronic location and the valid moves from said position
const animatronicMovements = {
    bonnie: {
        "1a":           ["1b", "5"],
        "1b":           ["2a", "5"],
        "2a":           ["2b", "3"],
        "2b":           ["3", "leftDoor"],
        "3":            ["2a", "leftDoor"],
        "5":            ["1b", "2a"],
        "leftDoor":     ["1b", "office"]
    },
    chica: {
        "1a":           ["1b"],
        "1b":           ["6","7"],
        "4a":           ["1b", "4b"],
        "4b":           ["4a", "rightDoor"],
        "6":            ["4a", "7"],
        "7":            ["4a", "6"],
        "rightDoor":    ["1b", "4a", "office"]
    },

    foxy: {
        "1c":           ["2a"],
        "2a":           ["leftDoor"],
        "leftDoor":     ["office"]
    },

    freddy: {
        "1a":           ["1b"],
        "1b":           ["7"],
        "7":            ["6"],
        "6":            ["4a"],
        "4a":           ["4b"],
        "4b":           ["4a", "office"]
    }
    
}



//  ====================================================================================
//* EVENT LISTENERS
//  ====================================================================================

window.addEventListener("load", loadIn);
document.addEventListener("keydown", handleKeyboardInput);

elements.playButton.addEventListener("click", pressPlay);
elements.optionsButton.addEventListener("click", pressOptions);

elements.optionsMenuBackText.addEventListener("click", pressOptionsMenuBack);

elements.nightSelectNight1Text.addEventListener("click", () => selectNight(1));
elements.nightSelectNight2Text.addEventListener("click", () => selectNight(2));
elements.nightSelectNight3Text.addEventListener("click", () => selectNight(3));
elements.nightSelectNight4Text.addEventListener("click", () => selectNight(4));
elements.nightSelectNight5Text.addEventListener("click", () => selectNight(5));
elements.nightSelectBackText.addEventListener("click", pressNightSelectBack);

elements.leftDoorButton.addEventListener("click", toggleLeftDoor);
elements.leftLightButton.addEventListener("click", toggleLeftLight);

elements.rightDoorButton.addEventListener("click", toggleRightDoor);
elements.rightLightButton.addEventListener("click", toggleRightLight);

elements.monitorButtonHitbox.addEventListener("mouseenter", toggleMonitor);
elements.monitorButtonHitbox.addEventListener("mouseleave", mouseLeaveMonitorButtonHitboxEvent)

elements.cam1aButton.addEventListener("click", () => switchCamera("1a"));
elements.cam1bButton.addEventListener("click", () => switchCamera("1b"));
elements.cam1cButton.addEventListener("click", () => switchCamera("1c"));
elements.cam2aButton.addEventListener("click", () => switchCamera("2a"));
elements.cam2bButton.addEventListener("click", () => switchCamera("2b"));
elements.cam3Button.addEventListener("click",  () => switchCamera("3"));
elements.cam4aButton.addEventListener("click", () => switchCamera("4a"));
elements.cam4bButton.addEventListener("click", () => switchCamera("4b"));
elements.cam5Button.addEventListener("click",  () => switchCamera("5"));
elements.cam6Button.addEventListener("click",  () => switchCamera("6"));
elements.cam7Button.addEventListener("click",  () => switchCamera("7"));

//  ====================================================================================
//* LOCAL STORAGE
//  ====================================================================================

function saveGameData(){
    localStorage.setItem("highestNightReached", gameState.highestNightReached);

    console.log("Saved highest night:", gameState.highestNightReached);
};

function loadGameData(){
    const savedHighestNight = localStorage.getItem("highestNightReached");
    console.log(savedHighestNight)

    if(savedHighestNight != null){
        gameState.highestNightReached = Number(savedHighestNight);
        console.log("Loaded highest night:", gameState.highestNightReached);
    }
    else{
        console.log("Nothing to load");
    }    
};

function resetGameData(){
    localStorage.removeItem("highestNightReached");

    gameState.highestNightReached = 1;
    gameState.currentNight = 1;

    console.log("Game data reset");

};


//  ====================================================================================
//* BOOTING & PRE-LOADING
//  ====================================================================================

function loadIn(){

    preLoadAssets();

    loadGameData()
    
    console.log("Load");
    setTimeout(() => fadeFromBlack(3), 100);
};

function preLoadAssets(){
    preLoadMonitorFrames();
};

function preLoadMonitorFrames(){
    assets.monitorFrames.forEach(function(path){
        const img = new Image();
        img.src = path;

    })
};

//  ====================================================================================
//* SCREEN MANAGEMENT
//  ====================================================================================


function switchToScreen(newScreen){
    hideScreen(gameState.currentScreen);
    showScreen(newScreen);

    gameState.currentScreen = newScreen;
}

function showScreen(newScreen){

    console.log("Showing Screen: ", newScreen)

    screens[newScreen].style.opacity = 1;
    screens[newScreen].style.pointerEvents = "auto";
    
};

function hideScreen(oldScreen){

    console.log("Hiding Screen: ", oldScreen)

    screens[oldScreen].style.opacity = 0;
    screens[oldScreen].style.pointerEvents = "none";

};

//  ====================================================================================
//* TITLE SCREEN
//  ====================================================================================

function pressPlay(){
    console.log("Play Pressed");

    updateUnlockedNights();

    //Needs the callback since the screen must switch AFTER the animation is done
    playMonitorUpAnimation(() => switchToScreen("nightSelect"));
    
};

function pressOptions(){
    console.log("Options Pressed");

    //Needs the callback since the screen must switch AFTER the animation is done
    playMonitorUpAnimation(() => switchToScreen("options"));
};

//  ====================================================================================
//* OPTIONS MENU
//  ====================================================================================

function pressOptionsMenuBack(){
    console.log("Back pressed");

    switchToScreen("title");
    playMonitorDownAnimation();

};

//  ====================================================================================
//* NIGHT SELECT SCREEN
//  ====================================================================================


function pressNightSelectBack(){
    console.log("Back pressed");

    hideNightSelectButtons();

    switchToScreen("title");
    playMonitorDownAnimation();
}

function updateUnlockedNights(){
    
    tryUnlockNight(1);
    tryUnlockNight(2);
    tryUnlockNight(3);
    tryUnlockNight(4);
    tryUnlockNight(5);

};

function tryUnlockNight(night){

    if(night <= gameState.highestNightReached){

        unlockNight(night);
    }
    else{

        lockNight(night);
    }
};

function unlockNight(night){

    nightButtons[night].style.opacity = 1;
    nightButtons[night].style.pointerEvents = "auto";

};

function lockNight(night){

    nightButtons[night].style.opacity = 0.5;
    nightButtons[night].style.pointerEvents = "none";

};


function selectNight(night){
    console.log("Selected Night ", night)

    gameState.currentNight = night;

    transitionIntoGame();
};

function hideNightSelectButtons(){

    Object.values(nightButtons).forEach(button => {
        button.style.pointerEvents = "none";
    });

};

//  ====================================================================================
//* USER INTERFACE
//  ====================================================================================

function showUserInterface(){
    console.log("UI SHOWN");
    elements.userInterface.style.opacity = 1;

};

function hideUserInterface(){
    elements.userInterface.style.opacity = 0;

};


//  ====================================================================================
//* TRANSITION INTO GAME
//  ====================================================================================

function transitionIntoGame(){

    hideNightSelectButtons();

    console.log("1");
    
    fadeToBlack(2);

    setTimeout(initializeNight, 3000);

    console.log("3");
    setTimeout(showNightText, 3000);

    setTimeout(showTimeText, 5000);

    console.log("4");
    setTimeout(hideNightText, 8000);
    setTimeout(hideTimeText, 8000);

    console.log("5");
    setTimeout(() => switchToScreen("gameWorld"), 8000);

    setTimeout(showUserInterface, 8000);
    
    console.log("6");
    setTimeout(() => fadeFromBlack(7), 9000);

    setTimeout(startGameClock, 9000);
    setTimeout(startGameLoop, 9000);

};

function initializeNight(){

    initializeDoors();

    initializeLights();

    initializeMonitor();
    showMonitorButton();

    initializeCamera();

    initializeHour();

    initializePower();

    initializeAnimatronics();

};

function fadeToBlack(seconds){

    console.log("Fading Black");

    elements.fadeBlackScreen.style.transition = `opacity ${seconds}s`;
    elements.fadeBlackScreen.style.opacity = 1; //2s transition
    elements.fadeBlackScreen.style.pointerEvents = "auto";
};

function fadeFromBlack(seconds){
    elements.fadeBlackScreen.style.transition = `opacity ${seconds}s`;
    elements.fadeBlackScreen.style.opacity = 0;
    elements.fadeBlackScreen.style.pointerEvents = "none";
};

function showNightText(){

    console.log("Showing Night Text");

    updateCurrentNightText();

    elements.fadeBlackScreenNightText.style.opacity = 1;
    
};

function hideNightText(){

    console.log("Hiding Night Text");
        
    elements.fadeBlackScreenNightText.style.opacity = 0;
};

function showTimeText(){
    elements.time1200amText.style.opacity = 1;
};

function hideTimeText(){
    elements.time1200amText.style.opacity = 0;
};

function updateCurrentNightText(){

    elements.fadeBlackScreenNightText.src = assets.nightText[gameState.currentNight];

    elements.gameNightText.src = assets.nightText[gameState.currentNight];

};

function initializeHour(){

    gameState.currentHour = 12;
    elements.gameTimeText.src = assets.timeText[12];
};



//  ====================================================================================
//* GAME CLOCK / GAMEPLAY LOOP
//  ====================================================================================

function advanceHour(){

    if (gameState.currentHour == 12){
        gameState.currentHour = 1;
    }
    
    else {
        gameState.currentHour += 1;
    }

    elements.gameTimeText.src = assets.timeText[gameState.currentHour];

    console.log("Advance Hour", gameState.currentHour); //TODO Debug

    if (gameState.currentHour == 6){

        console.log("MADE IT TO 6AM!!!"); //TODO Debug
        stopGameClock();
        transitionIntoNightComplete();
    }

    updateAnimatronicAILevelsDueToAdvanceHour();
        

};

function startGameClock(){

    gameClockInterval = setInterval(advanceHour, gameConfiguration.hourLengthInSeconds * 1000);

    gameState.gameRunning = true;

};

function stopGameClock(){

    clearInterval(gameClockInterval);

    gameState.gameRunning = false;

};


function startGameLoop(){

    gameState.lastFrameTime = performance.now()

    console.log(gameState.lastFrameTime)

    //This starts the loop of the gameLoop function
    requestAnimationFrame(gameLoop); 
};


function gameLoop(currentFrameTime){

    if (!gameState.gameRunning){
        return;
    }

    const deltaTime = currentFrameTime - gameState.lastFrameTime

    gameState.lastFrameTime = currentFrameTime;

    // console.log(deltaTime)

    const deltaTimeInSeconds = deltaTime / 1000;


    drainPower(deltaTimeInSeconds);


    if(checkPowerDepleted()){
        killPlayer();
    };




    gameState.animatronics.bonnie.movementTimer += deltaTimeInSeconds;

    checkAnimatronicsMovement();





    // TODO All animatronic logic goes here


    requestAnimationFrame(gameLoop);

};

function checkPowerDepleted(){

    if (gameState.powerRemaining == 0){
        return true;
    }


}




//  ====================================================================================
//* NIGHT PROGRESSION / GAME OVER / COMPLETE NIGHT
//  ====================================================================================

function transitionIntoNightComplete(){

    hideUserInterface();
    hideMonitorButton();
    initializeMonitor();
    hideCameraUI();

    switchToScreen("nightComplete");

    incrementHighestNightReached();

    setTimeout(() => switchToScreen("title"), 5000)

};

function incrementHighestNightReached(){

    console.log(gameState.highestNightReached)

    console.log(gameState.currentNight == gameState.highestNightReached && gameState.highestNightReached < 5)

    if(gameState.currentNight == gameState.highestNightReached && gameState.highestNightReached < 5){
        gameState.highestNightReached++;

        console.log(gameState.highestNightReached)

        saveGameData();
    }

};

function killPlayer(animatronic){

    stopGameClock();

    playJumpscare(animatronic)

    setTimeout(() => hideJumpscare(), 1000);
    setTimeout(() => transitionIntoGameOver(), 1000);


};

function transitionIntoGameOver(){

    hideUserInterface();
    hideMonitorButton();
    initializeMonitor();
    hideCameraUI();

    switchToScreen("gameOver");

    setTimeout(() => switchToScreen("title"), 5000)
}

//  ====================================================================================
//* BATTERY / POWER DRAINAGE
//  ====================================================================================

function initializePower(){
    gameState.powerRemaining = 99.9;
    gameState.powerUsage = 1;
    
    updatePowerUsage();
    updatePowerRemaining();
};

function updatePowerUsage(){
    elements.gameUsageBars.src = assets.usageBars[gameState.powerUsage];
    // console.log(gameState.powerUsage)
};

function incrementPowerUsage(){
    gameState.powerUsage++;
    updatePowerUsage();
}

function decrementPowerUsage(){
    gameState.powerUsage--;
    updatePowerUsage();
}

function updatePowerRemaining(){
    elements.gamePowerRemaining.textContent = `${Math.floor(gameState.powerRemaining)}%`
};

function decrementPowerRemaining(amount){

    gameState.powerRemaining = Math.max(0, gameState.powerRemaining - amount);

    updatePowerRemaining();
};


function drainPower(deltaTimeInSeconds){

    const drainRatePerSecond = gameConfiguration.powerDrainRatesPerSecond[gameState.powerUsage]

    const drainAmount = drainRatePerSecond * deltaTimeInSeconds;

    decrementPowerRemaining(drainAmount)

};







//  ====================================================================================
//* DOORS
//  ====================================================================================

function toggleLeftDoor(){
    if (gameState.leftDoorState == "open") {

        closeDoor("left");
        incrementPowerUsage();
        
    }
    else {

        openDoor("left");
        decrementPowerUsage();
        
    }
};

function toggleRightDoor(){
    if (gameState.rightDoorState == "open") {

        closeDoor("right");
        incrementPowerUsage();
        
    }
    else {

        openDoor("right");
        decrementPowerUsage();
        
    }
};

function closeDoor(side){
    if(side == "left"){
        elements.leftDoorButton.src = assets.leftDoorButton.on;
        gameState.leftDoorState = "closed";

        elements.leftDoor.style.top = "158px";
    }
    else{
        elements.rightDoorButton.src = assets.rightDoorButton.on;
        gameState.rightDoorState = "closed";

        elements.rightDoor.style.top = "158px";

    }
};

function openDoor(side){
    if(side == "left"){
        elements.leftDoorButton.src = assets.leftDoorButton.off;
        gameState.leftDoorState = "open";

        elements.leftDoor.style.top = "-354px";
    }
    else{
        elements.rightDoorButton.src = assets.rightDoorButton.off;
        gameState.rightDoorState = "open";

        elements.rightDoor.style.top = "-354px";
    }
};

function initializeDoors(){
    openDoor("left");
    openDoor("right");
};

//  ====================================================================================
//* LIGHTS
//  ====================================================================================

function toggleLeftLight(){
    if (gameState.leftLightState == "off") {

        turnLightOn("left");
        incrementPowerUsage();
        
    }
    else {

        turnLightOff("left");
        decrementPowerUsage();
        
    }

    if (gameState.rightLightState == "on"){
        setTimeout(() => turnLightOff("right"),100);
        setTimeout(() => turnLightOn("right"),125);
        setTimeout(() => turnLightOff("right"),150);

        decrementPowerUsage();
    }
};

function toggleRightLight(){
    if (gameState.rightLightState == "off") {

        turnLightOn("right");
        incrementPowerUsage();

    }
    else {

        turnLightOff("right");
        decrementPowerUsage();
        
    }

    if (gameState.leftLightState == "on"){
        setTimeout(() => turnLightOff("left"),100);
        setTimeout(() => turnLightOn("left"),125);
        setTimeout(() => turnLightOff("left"),150);

        decrementPowerUsage();
    }
};

function turnLightOff(side){

    if(side == "left"){
        elements.leftLightButton.src = assets.leftLightButton.off;
        gameState.leftLightState = "off";

        elements.leftDoorwayLight.style.opacity = 0;
        elements.leftWindowLight.style.opacity = 0;
        elements.leftDoorwayBonnie.style.opacity = 0;   
        elements.leftWindowBonnie.style.opacity = 0;    
    }
    else{

        elements.rightLightButton.src = assets.rightLightButton.off;
        gameState.rightLightState = "off";

        elements.rightDoorwayLight.style.opacity = 0;
        elements.rightWindowLight.style.opacity = 0;

        // TODO This statment is for the Chica test, it can be removed eventually
        elements.rightWindowChica.style.opacity = 0;    //REMOVE LATER
    }
};

function turnLightOn(side){

    if(side == "left"){
        elements.leftLightButton.src = assets.leftLightButton.on;
        gameState.leftLightState = "on";

        
        if (gameState.animatronics.bonnie.location == "leftDoor") {
            elements.leftDoorwayBonnie.style.opacity = 1;
            elements.leftWindowBonnie.style.opacity = 1;
        }
        else {
            elements.leftDoorwayLight.style.opacity = 1;
            elements.leftWindowLight.style.opacity = 1;
        }
    }


    else{
        elements.rightLightButton.src = assets.rightLightButton.on;
        gameState.rightLightState = "on";

        elements.rightDoorwayLight.style.opacity = 1;

        //TODO This if statment is for the Chica test, it can be removed eventually
        if (gameState.testChicaAppearance == "off") {
            elements.rightWindowLight.style.opacity = 1;
        }
        else {
            elements.rightWindowChica.style.opacity = 1;    //TODO REMOVE LATER
        }
    }

};

function initializeLights(){
    turnLightOff("left");
    turnLightOff("right");
};

//  ====================================================================================
//* MONITOR
//  ====================================================================================

function toggleMonitor(){

    gameState.mouseInMonitorButtonHitbox = "yes";

    if (gameState.monitorAnimationState == "inProgress") return;

    makeMonitorButtonHidden();

    if (gameState.monitorStatus == "down") {

        flipMonitorUp();
        incrementPowerUsage();

    }
    else {
        
        flipMonitorDown();
        decrementPowerUsage();
        
        //sets animatronic equal to the animatronic in the office, or null if none are in the office
        const animatronic = checkAnimatronicsInOffice();

        if (animatronic != null){
            killPlayer(animatronic);
        }




    }
};

function makeMonitorButtonHidden(){
    elements.monitorButton.style.opacity = 0;
};

function showMonitorButton(){
    elements.monitorButton.style.opacity = 1;
    elements.monitorButtonHitbox.style.pointerEvents = "auto";
};

function hideMonitorButton(){
    elements.monitorButton.style.opacity = 0;
    elements.monitorButtonHitbox.style.pointerEvents = "none";
};

function flipMonitorUp(){

    // If the lights are on, the power usage needs decreased when the monitor flips up since it forces the lights off
    if (gameState.leftLightState == "on" || gameState.rightLightState == "on"){
        decrementPowerUsage();
    }


    //Force door lights off
    setTimeout(() => turnLightOff("left"), 500);
    setTimeout(() => turnLightOff("right"), 500);

    

    // showCameraUI is sent as a callback to play when the animation is finished
    playMonitorUpAnimation(showCameraUI);

};

function playMonitorUpAnimation(callback){

    gameState.monitorAnimationState = "inProgress";

    let monitorFrame = 1;

    let monitorSequence = setInterval(function () {
        elements.monitorAnimation.src = assets.monitorFrames[monitorFrame];

        monitorFrame++;

        if (monitorFrame > 9) {

            clearInterval(monitorSequence);

            gameState.monitorAnimationState = "finished";
            gameState.monitorStatus = "up";
  
            // Runs the function that was passed in after the animation finishes 
            if(callback){
                callback();
            }
        }
    }, 40);
};

function flipMonitorDown(){
    
    hideCameraUI();

    playMonitorDownAnimation();


    // TODO REMOVE LATER
    if (gameState.prankJumpscareEnabled && gameState.currentScreen == "gameWorld"){

        const num = Math.floor(Math.random() * 5);

        console.log(num);

        if (num == 1){
            killPlayer();
        }
    }
    
};

function playMonitorDownAnimation(callback){
    
    gameState.monitorAnimationState = "inProgress";

    let monitorFrame = 8;
    
    let monitorSequence = setInterval(function () {
        elements.monitorAnimation.src = assets.monitorFrames[monitorFrame];

        monitorFrame--;

        if (monitorFrame < 0) {
            clearInterval(monitorSequence);

            gameState.monitorAnimationState = "finished";
            gameState.monitorStatus = "down";

            if(gameState.currentScreen == "gameWorld" && gameState.mouseInMonitorButtonHitbox == "no"){
                showMonitorButton();
            }

            if(callback){
                callback();
            }
        }
    }, 40);
};

function mouseLeaveMonitorButtonHitboxEvent(){
    gameState.mouseInMonitorButtonHitbox = "no";

    if (gameState.monitorAnimationState == "finished" && gameState.currentScreen == "gameWorld"){
        showMonitorButton();
    }

};

function initializeMonitor(){
    gameState.monitorStatus = "down";
    gameState.monitorAnimationState = "finished";
    gameState.mouseInMonitorButtonHitbox = "no";

    elements.monitorAnimation.src = assets.monitorFrames[0];

    elements.cameraMap.style.opacity = 0;
    elements.cameraOutline.style.opacity = 0;
    elements.cameraButtonsDiv.style.opacity = 0;
    elements.cameraBackground.style.opacity = 0;

};

//  ====================================================================================
//* CAMERAS
//  ====================================================================================

function showCameraUI(){
    elements.cameraUI.style.pointerEvents = "auto";

    elements.cameraMap.style.opacity = 1;
    elements.cameraOutline.style.opacity = 1;
    elements.recordingLight.style.opacity = 1;
    elements.recordingLight.classList.add("recording-blink");
    elements.cameraButtonsDiv.style.opacity = 1;
    elements.cameraBackground.style.opacity = 0.4;  
    elements.roomNameText.style.opacity = 1;
    elements.cameraMapSmallYouText.style.opacity = 1;
    elements.cameraMapBigYouText.classList.add("you-text-blink");

    displayPresentAnimatronicsOnCamera();

    
    if(gameState.mouseInMonitorButtonHitbox == "no"){
        showMonitorButton();
    }  
};

function hideCameraUI(){
    elements.cameraUI.style.pointerEvents = "none";

    elements.cameraMap.style.opacity = 0;
    elements.cameraOutline.style.opacity = 0;
    elements.recordingLight.style.opacity = 0;
    elements.recordingLight.classList.remove("recording-blink");
    elements.cameraButtonsDiv.style.opacity = 0;
    elements.cameraBackground.style.opacity = 0;
    elements.roomNameText.style.opacity = 0;
    elements.cameraMapSmallYouText.style.opacity = 0;
    elements.cameraMapBigYouText.classList.remove("you-text-blink");

    elements.cameraBonnie.style.opacity = 0;
    elements.cameraChica.style.opacity = 0;
    elements.cameraFreddy.style.opacity = 0;
};

function switchCamera(newCamera){

    console.log(newCamera);     // TODO REMOVE LATER

    // Turn current camera button off
    setCameraButton(gameState.currentCamera, "off");
    
    // Update the current camera
    gameState.currentCamera = newCamera;

    // Turn new camera button on
    setCameraButton(gameState.currentCamera, "on")

    //Change to new camera's image
    setCameraBackground(gameState.currentCamera);

    setRoomName(newCamera);

    displayPresentAnimatronicsOnCamera();
};

function setCameraButton(camera, state){
    //Changes the path of the respective camera button using string manipulation
    elements[`cam${camera}Button`].src = `assets/images/monitor/camera-buttons/cam-${camera}-button-${state}.png`;

}

function setCameraBackground(camera){
    elements.cameraBackground.src = `assets/images/monitor/camera-backgrounds/cam-${camera}.png`;

};

function initializeCamera(){

    const startingCamera = "1a";

    setCameraButton(gameState.currentCamera, "off");

    gameState.currentCamera = startingCamera;

    setCameraButton(gameState.currentCamera, "on");

    setCameraBackground(gameState.currentCamera);
};

function setRoomName(newCamera){
    elements.roomNameText.textContent = cameraRoomNames[newCamera]

};


function displayPresentAnimatronicsOnCamera(){

    //The animatronics on the camera does not update if the monitor is down
    if (gameState.monitorStatus == "down") return;


    if (gameState.animatronics.bonnie.location == gameState.currentCamera){
        elements.cameraBonnie.style.opacity = 1;
    }
    else{
        elements.cameraBonnie.style.opacity = 0;
    }

    if (gameState.animatronics.chica.location == gameState.currentCamera){
        elements.cameraChica.style.opacity = 1;
    }
    else{
        elements.cameraChica.style.opacity = 0;
    }

    if (gameState.animatronics.freddy.location == gameState.currentCamera){
        elements.cameraFreddy.style.opacity = 1;
    }
    else{
        elements.cameraFreddy.style.opacity = 0;
    }

};

function  hideAnimatronicsOnCamera(){

    if (gameState.animatronics.bonnie.location != gameState.currentCamera){
        elements.cameraBonnie.style.opacity = 0;
    }

    if (gameState.animatronics.chica.location != gameState.currentCamera){
        elements.cameraChica.style.opacity = 0;
    }

    if (gameState.animatronics.freddy.location != gameState.currentCamera){
        elements.cameraFreddy.style.opacity = 0;
    }

};


//  ====================================================================================
//* ANIMATRONICS
//  ====================================================================================



function playJumpscare(animatronic){

    elements.jumpscareImage.src = assets.animatronicJumpscares[animatronic]

    elements.jumpscareImage.style.opacity = 1;

    if(animatronic == "freddy"){
        elements.jumpscareImage.style.animation = "freddyJumpscareZoom 0.4s forwards";
    }

    else if(animatronic == "chica"){
        elements.jumpscareImage.style.animation = "chicaJumpscareZoom 0.4s forwards";

    }

    else if(animatronic == "bonnie"){
        elements.jumpscareImage.style.animation = "bonnieJumpscareZoom 0.4s forwards";
        
    }

}

function initializeAnimatronics(){

    gameState.animatronics.bonnie.location = "1a";
    gameState.animatronics.chica.location = "1a";
    gameState.animatronics.freddy.location = "1a";
    gameState.animatronics.foxy.location = "1c";

    gameState.animatronics.bonnie.movementTimer = 0;

    gameState.animatronics.bonnie.aiLevel = gameConfiguration.animatronicAILevels[gameState.currentNight].bonnie;
    gameState.animatronics.chica.aiLevel = gameConfiguration.animatronicAILevels[gameState.currentNight].chica;
    gameState.animatronics.foxy.aiLevel = gameConfiguration.animatronicAILevels[gameState.currentNight].foxy;
    gameState.animatronics.freddy.aiLevel = gameConfiguration.animatronicAILevels[gameState.currentNight].freddy;

};


function hideJumpscare(){

    elements.jumpscareImage.style.opacity = 0;
}

function moveAnimatronic(animatronic, location){

    gameState.animatronics[animatronic].location = location;

};

function checkAnimatronicsMovement(){
    
    handleBonnieLogic();

    //TODO Add other animatronics here

};


function handleBonnieLogic (){

    const numSecondsForAMovementChance = 5;

    //Bonnie only can move if it has been x amount of seconds
    if (gameState.animatronics.bonnie.movementTimer >= numSecondsForAMovementChance){

        const randNum1to20 = Math.floor(Math.random() * 20) + 1;

        console.log(randNum1to20);

        // Successful roll, so animatronic will move
        if (randNum1to20 <= gameState.animatronics.bonnie.aiLevel){


            // Handles logic for every location that isnt the leftDoor and office
            if (gameState.animatronics.bonnie.location != "leftDoor" && gameState.animatronics.bonnie.location != "office"){

                // const previousLocation = gameState.animatronics.bonnie.location;

                const validMoveLocations = getAnimatronicPossibleMoveLocation("bonnie");

                // Randomly choses a possibleLocation with equal probability
                const randomIndex = Math.floor(Math.random() * validMoveLocations.length);

                const newLocation = validMoveLocations[randomIndex];

                console.log("ValidMoveLocations:", validMoveLocations);
                console.log("randomIndex:", randomIndex);
                console.log("newLocation", newLocation);

                moveAnimatronic("bonnie", newLocation);


                if (newLocation == "leftDoor" && gameState.leftLightState == "on"){
                    turnLightOff("left");
                    decrementPowerUsage();
                }
            }

            //Handles logic when Bonnie is a the leftDoor before the movement
            else if (gameState.animatronics.bonnie.location == "leftDoor"){

                // Bonnie must move into the office if door is up, else he will move to 1b
                if (gameState.leftDoorState == "open"){
                    moveAnimatronic("bonnie", "office");

                    console.log("Moved to office");
                }
                else{
                    moveAnimatronic("bonnie","1b");

                    console.log("Moved to 1b");
                }


                // If the left light is on, it must be forced off no matter where he moves
                if (gameState.leftLightState == "on"){
                        turnLightOff("left");
                        decrementPowerUsage();
                }
            }

            //TODO Add logic for when Bonnie reaches the office





            if (gameState.monitorStatus == "up"){
                displayPresentAnimatronicsOnCamera();
            }
        }



        
        else{
            console.log("Bonnie movement failed");
        }

        gameState.animatronics.bonnie.movementTimer = 0;

    };

};


function getAnimatronicPossibleMoveLocation(animatronic){

    const currentLocation = gameState.animatronics[animatronic].location;

    const validMoves = animatronicMovements[animatronic][currentLocation];

    return validMoves
};


function checkAnimatronicsInOffice(){

    for (const animatronic in gameState.animatronics){

        if (gameState.animatronics[animatronic].location == "office"){
            return animatronic;
        }

    }

    return null;

};


function updateAnimatronicAILevelsDueToAdvanceHour(){

    if (gameState.currentHour == 2){
        gameState.animatronics.bonnie.aiLevel++;

        console.log("Increased Bonnie's AI Level by 1");
    }

    else if (gameState.currentHour == 3 ){
        gameState.animatronics.bonnie.aiLevel++;
        gameState.animatronics.chica.aiLevel++;
        gameState.animatronics.foxy.aiLevel++;

        console.log("Increased Bonnie's AI Level by 1");
        console.log("Increased Chica's AI Level by 1");
        console.log("Increased Foxy's AI Level by 1");
    }

    else if (gameState.currentHour == 4 ){
        gameState.animatronics.bonnie.aiLevel++;
        gameState.animatronics.chica.aiLevel++;
        gameState.animatronics.foxy.aiLevel++;

        console.log("Increased Bonnie's AI Level by 1");
        console.log("Increased Chica's AI Level by 1");
        console.log("Increased Foxy's AI Level by 1");
    }

};






//  ====================================================================================
//* DEBUGGING / TEMPORARY FUNCTIONS
//  ====================================================================================

function handleKeyboardInput(event){
    // if      (event.key.toLowerCase() == "b") {

    //     toggleTestBonnieAppearance();
    // }
    if (event.key.toLowerCase() == "c") {

        toggleTestChicaAppearance();
    }

    else if (event.key.toLowerCase() == "i"){
        advanceHour();
    }

    else if (event.key.toLowerCase() == "k"){
        killPlayer();
    }

    else if (event.key.toLowerCase() == "m"){
        decrementPowerRemaining(1);
    }

    else if (event.key.toLowerCase() == "r"){
        location.reload();
    }

    else if (event.key.toLowerCase() == "p"){
        gameState.prankJumpscareEnabled = true;
    }

    else if (event.key.toLowerCase() == "s"){
        saveGameData();
    }

    else if (event.key.toLowerCase() == "x"){
        resetGameData();
    }

    else if (event.key.toLowerCase() == "1"){
        gameState.highestNightReached = 1;
    }

    else if (event.key.toLowerCase() == "2"){
        gameState.highestNightReached = 2;
    }

    else if (event.key.toLowerCase() == "3"){
        gameState.highestNightReached = 3;
    }

    else if (event.key.toLowerCase() == "4"){
        gameState.highestNightReached = 4;
    }

    else if (event.key.toLowerCase() == "5"){
        gameState.highestNightReached = 5;
    }
};

function toggleTestBonnieAppearance(){
    if (gameState.testBonnieAppearance == "off") {
        gameState.testBonnieAppearance = "on";
    }
    else {
        gameState.testBonnieAppearance = "off";
    }
    console.log("Bonnie: ", gameState.testBonnieAppearance);    
}

function toggleTestChicaAppearance(){
    if (gameState.testChicaAppearance == "off") {
        gameState.testChicaAppearance = "on";
    }
    else {
        gameState.testChicaAppearance = "off";
    }
    console.log("Chica: ", gameState.testChicaAppearance);
}

function chooseRandomAnimatronicJumpscare(){
    const animatronicList = ["freddy", "chica", "bonnie"]

    const index = Math.floor(Math.random() * 3)

    const randAnimatronic = animatronicList[index]

    return randAnimatronic
}

