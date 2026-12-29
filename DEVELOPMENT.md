# Five Nights at Freddy's 1: Redrawn - Development Log

This project, *Five Nights at Freddy's 1: Redrawn*, is a fan-made recreation by Caden Croft created for educational and portfolio purposes. The original *Five Nights at Freddy's* was created by Scott Cawthon. All original gameplay concepts and characters belong to him.

## **Game Description**
The player takes on the role of a night guard working at Freddy Fazbear's Pizza. At first, the job seems simple, but it soon becomes clear that Freddy's is not as safe as it first seemed. In this recreation of the classic *Five Nights at Freddy's*, the player has to make it through five nights on high alert in order to survive. Shut the doors, watch the cameras, do whatever it takes to not let *them* in. Just don't forget about the power...

## **Project Overview**
*Five Nights at Freddy's 1: Redrawn* is a personal project inspired by Scott Cawthon's *Five Nights at Freddy's*. Every visual asset in this project was redrawn from scratch in Procreate, and the game was recreated using HTML, CSS, and JavaScript in Visual Studio Code. 

I decided to create this project to accomplish a few goals. First of all, I wanted to become familiar with the process of making a game. I knew this project wouldn't make me an expert at game development, but rather it would teach me how to develop a strategy for creating the game, to design and draw the background images and sprites, to code in HTML, CSS, and JavaScript, to keep my code organized neatly while being efficient, to document my progress throughout development, and to test and fix bugs.

I am a Software Engineering and Data Science Mathematics student at IUP, and I am trying to further build a portfolio of my creations and learn more about the different areas of my field. I have never made a game before and I have very little experience with using HTML, CSS, and JavaScript, so this project will allow me to gain a basic understanding in these areas. I chose to recreate *Five Nights at Freddys* instead of creating my own original game so that I could focus more on the development process of a game, and not get stuck on the design process of creating a game completely from scratch.

## **Technologies Used**
- HTML
- CSS
- JavaScript
- Procreate
- Visual Studio Code
- Git / GitHub

## **Current Progress**
- [x] Office background is in place
- [x] Door and light buttons are in place and control their respective doors and lights
- [x] Door animations implemented
- [x] Temporary Bonnie and Chica office appearance for testing
- [x] Monitor flips up and down
- [x] When the monitor is up, the camera UI appear
- [x] The camera buttons are in place and will change the camera image


## **Development Milestones**

### 7/9/26
- Added office background image.
- Added left and right door buttons with on/off sprites.
- Added left and right light buttons with on/off sprites.
- Added functionality to make left and right door and light buttons change appearance when pressed.
- Added left and right doorway and window light sprites.
- Added functionality to make left and right doorway and window lights turn on when their respective buttons are pressed.
- Added left and right door sprites.
- Added functionality to make left and right doors slide open and closed when their respective button is pressed.

### 7/10/26
- Added Bonnie and Chica doorway/window sprites. 
- Added temporary keyboard controls for Bonnie and Chica's appearance for testing purposes (to be removed later).

### 7/13/26
- Added the monitor button UI to the bottom of the screen.
- Added the monitor animation frames.
- Added functionality to make the monitor raise and lower when the mouse hovers over the monitor button.
- Added this `DEVELOPMENT.md` file to document progress and changes.

### 7/14/26
- Completely refactored `script.js`.
- Organized the code into logical sections (assets, game state, HTML elements, event listeners, and game functions).
- Reduced code duplication by moving event listener logic into functions.
- Added an `assets` object for storing image paths, a `gameState` object for storing global game state variables, and an `elements` object for storing HTML element references.
- Added an asset preloading system for the monitor animation frames to fix bugged animation on GitHub Pages.
- Added camera buttons with on/off sprites to the monitor screen.
- Added functionality to make camera buttons change appearance when pressed.
- Added camera map UI to the monitor screen.
- Added temporary camera images so that the camera buttons can be tested.
- Added functionality to make the camera buttons change to their respective camera image.
- Added `turnOffLight`, `turnOnLight`, `closeDoor`, `openDoor`, `setCameraButton`, and `setCameraBackground` helper functions and refactored code within their parent functions `toggleLeftDoor`, `toggleLeftLight`, `toggleRightDoor`, `toggleRightLight`, and `switchCamera` for efficiency.
- Added functionality to force left and right doorway lights off whenever the monitor is raised. 
- Added `flipMonitorUp `, `flipMonitorDown`, `toggleTestBonnieAppearance` and `toggleTestChicaAppearance` and refactored code within their parent functions `toggleMonitor` and `handleKeyboardInput` for efficiency.

### 7/27/26
- Organized the door and button sprites into `doors-buttons` folder, and the office background into `background` folder.
- Refactored `setCameraButton` to be simpler.

### 7/28/26
- Refactored `index.html` and `style.css` to separate game world elements and ui elements by adding a `viewport` -> `game-world` div branch, and a `user-interface` div branch.
- Added a hitbox for the monitor button and switched event listeners from the montor button image to the hitbox. This allows for the monitor button sprite to turn invisible and visible without affecting the event listener.
- Added a system to hide the monitor button sprite while the cursor is hovering over the monitor button hitbox, and for the button sprite to reappear once the cursor leaves the hitbox. Includes changes to `toggleMonitor`, `flipMonitorUp`, and `flipMonitorDown` and also includes new functions `mouseLeaveMonitorButtonHitboxEvent`, `makeMonitorButtonHidden`, and `makeMonitorButtonVisible`.
- Added comments to show what the possible states are for the `gameState` variables.

### 7/30/26
- Added title screen background along with "Play" and "Options" buttons.
- Added functionality to make the Play and Options button scale up when hovered.
- Added functionality to make the Play button transition into the office scene with a fade to black transition.
- Added "Night X" text that displays the current night during the fade to black transition.
- Added fade in effect when the game is opened.
- Replaced `office-background.png` with a new version that fixed a visual error.

### 7/31/26
- Refactored `script.js` to better organize functions by moving functions from "main" and "helper" categories to instead by organized by purpose, such as "initialization", "doors", "lights", etc.
- Refactored `pressPlay` into functions `fadeToBlack`, `hideTitleScreen`, `showNightText`, `hideNightText`, `startGame` to improve organization and readability
- Function `startGame` acts as the start to the game and uses `fadeFromBlack` and `showGameWorld`.
- Functions `fadeToBlack` and `fadeFromBlack` now have a parameter to specify how many seconds the fade lasts.
- Function `loadIn` now preloads the assets using `preLoadAssets` function, along with fading in from black.
- Added `showTitleScreen` function.
- Refactored `startGame` to call `initializeNight` which calls `initializeDoors`, `initializeLights`, `initializeMonitor`, and `initializeCamera`, which set the state of all the game elements to default while bypassing other things such as sound effects.
- Refactored `style.css` to better organize CSS rules by category of their ids.
- Changed comments to utilize the Better Comments extension.
- Added debug tool to reload the page when "r" is pressed.
- Refactored `flipMonitorUp` and `flipMonitorDown` to call helper functions `playMonitorUpAnimation` and `playMonitorDownAnimation` respectively, so that the monitor animations can be reused elsewhere (such as for the Night Select and Option menus). `PlayMonitorUpAniamtion` also accepts the `showCameraUI` function, which will run after the animation is finished.

### 8/2/26
- Refactored `index.html` to separate elements into propery hierarchical categories. `montior-ui` is now outside of `game-world` and now consists of `monitor-animation`, `monitor-screen`, `monitor-button` and `monitor-button-hitbox`. `monitor-screen`now consists of `camera-ui` which consists all the elements for the camera system, and it can be scaled to hold other ui, such as the night select menu.
- Refactored `style.css` to rework all Z-indexes to be more logical and properly structured (see z-index map).
- Modified `script.js` to be compatible with changes stated above.
- Added HTML elements for the night select screen.
- Positioned night select elements in CSS.
- Refactored `script.js` to better handle switching screens. There is now a function `switchToScreen(newScreen)` that includes generic functions `hideScreen(currentScreen)` and `showScreen(newScreen)`. These generic functions replace the repetitive functions `showTitleScreen`, `hideTitleScreen`, `showGameWorld`, `hideGameWorld`, etc. A dictionary called `screens` hold each of the possible screens.
- Added functionality to make the Play button transition to the night select screen using a monitor up animation, and a back button.
- Added functionality to make the Options button transition to the options menu using a monitor up animation, and a back button. 
- Added functionaltiy to transition into the game when the desired night is selected. Each eventListener directs to `selectNight(night)`, which sets the current night and then runs `startGame()`, which plays the fade in/out animation, displays the selected night text, initializes the game, and switches to the gameWorld.
- The current selected night now displays depending on what the user selects.
- Added a highest night unlocked functionality that keeps track of the highest night that the player has reached. In the night select menu, only the unlocked nights will be white and clickable. The other locked nights won't be able to be clicked and will be grayed out.
- Added temporary function to change the highest night reached using 1-5 keys for debugging.
- Added local storage saving and loading functionality. When the game loads, it checks to see if there is local storage and if so, it loads in the `highestNightReached` variable. Temporarily, "s" saves the current `highestNightReached` to local storage, which will later be replaced by saving the game when a night is complete. Temporarily, "x" resets the current `highestNightReached` to local storage, which will later be replaced by a "Reset Game Data" button in the options menu.
- Added camera outline visual when camera monitor is up as well as while the select night and options menus are up.
- Added red recording light to the camera UI.
- Added the "12:00 AM" text during the night fade in screen and functions `showTimeText` and `hidetimeText`.
- Moved all text images into the /text folder.
- Added the "X AM" text that appears in the top right once the game starts.

### 10/7/26
- Added `currentHour` variable to `gameState` and created function `initializeHour` to initialize its value to 12. 
- Modified the timeText file paths in the `assets` object to correspond to their respective hour.
- Renamed the `startGame` function to `transitionIntoGame` since that function contains the code for the transition rather than actually starting the game.
- Added function `advanceHour` that increments the `currentHour` gameState and the `timeText` sprite to the next hour
- "i" keybind temporarily calls the `advanceHour` function for testing purposes.
- Added `startGameClock` and `stopGameClock` functions to begin and end the interval function which controls the game clock. The purpose of these functions is to control when `advanceHour` is called. The game clock starts as soon as the screen fades in from black, and is stopped when the hour advances to 6.  
- Renamed multiple html id related to the night text to be more specific in order to avoid confusion due to the night text appearing in multiple places.
- Created the main `gameLoop` function that activates as soon as the screen fades in from black. It is stopped once the variable `gameRunning` is false. The `gameLoop` function uses the `requestAnimationFrame` function to ensure it is in sync with the browser.
- Added the "Night X" text to the UI in the game. It's source image updates in `updateCurrentNightText`, along with the "Night X" in the fade black screen.

### 12/17/26
- Added temporary image `night-complete-screen` into `screens` folder.
- Added functionality that makes the `night-complete-screen` appear when the game reaches 6am. This requires the funciton `transitionIntoNightComplete`, which is called inside `advanceHour` when the current hour equals 6. This function calls `hideUserInterface` and `hideMonitorButton` to remove those elements from the screen. It also calls `switchToScreen("nightComplete")`.
- Renamed `makeMonitorButtonVisible` to `showMonitorButton`
- Moved `showMonitorButton` outside of `initializeMonitor` so the monitor can be initialized without showing the button.
- Modified `mouseLeaveMonitorButtonHitboxEvent` to only show the monitor button if the current screen is the gameWorld. This fixes the issue where the monitor button will show on the title screen if the game ends with the cursor hovering over it.
- Added `incrementHighestNightReached` that increments the variable `highestNightReached` if the player completed the highest night unlocked.
- Added functionality to save the game once the night is completed.
- Added temporary image `game-over-screen` and functionality that runs `killPlayer`, which stops the game clock and transitions into the Game Over screen.
- Added temporary keybind where pressing k initiated a death and calls `killPlayer` for testing purposes.
- Added functionality where pressing k initiates a temporary jumpscare, randomly choosing between freddy, chica, or foxy. Their head appears on the screen and then zooms in close to the camera, and then it disappears and the Game Over screen appears.
- Added temporary functionality where if you press p, there is a 1/5 chance of a jump scare when the monitor goes down.

### 12/18/26
- Added the sprites for `power-left-text`, `usage-text` and all 4 stages of `usage-bars`.
- Formatted the Power Left text, Usage text, and Usage Bars to the bottom left of the screen.
- Completely restructured the project image file tree to be organized more logically.
- Added functionality that if one door light is on and the other turns on, the former light turns off with a little flicker. This forces only one door light to be on at any given time
- Added a small delay for turning the door lights off when the monitor flips up
- Added `powerUsage` and `powerRemaining` gameState variables.
- Added functionality that increases and decreases `powerUsage` depending on if a light turns on/off, if a door opens/closes, and if the monitor does up/down. This also updates the usage bars sprite on screen
- Added the power remaining percentage as a html div, and formatted it to its proper position
- Added functions that decrement the power remaining percentage by an amount, and that update the display.
- Added temporary keybind m that decrements the power by 1%
- Now initializes the power usage to 1 and the power remaining to 99% and updates the sprites upon loading a new game.
- Added system within `gameLoop` to calculate the delta time between last frame and the current frame. This is used to calculate how much the power percentage should decreased, and will be used for calculating animatronic movement.
- Added a dictionary `gameConfiguration` that holds `powerDrainRatePerSecond` which specifies how quickly the power drains at each usage level.
- Added feature that calls `killPlayer` when power reaches 0. Will be replaced with a freddy scene in the future.
- Added `hourLengthInSeconds` to `gameConfiguration`
- Set default power percentage to 99.9, and the display uses floor so it shows 99. When it gets to under one, it shows 0 for a little bit before the jumpscare.
- Set a safety net so the percentage can never go below 0

### 12/20/26
- Added the name of the room corresponding to the currently selected camera above the monitor button.
- Added the YOU text to the camera map, and also the blinking white square to indicate the players position.
- Created dictionary `animatronicMovements` that stores each room that each animatronic can be at along with their corresponding valid moves.
- Added sub-dicitonary `animatronics` to `gameState` that holds the state of each animatronic.
- Added temporary bonnie, chica, and freddy head sprites to the camera UI that shows their current location. 
- Added functionality that makes the animatronic sprites appear on the camera only if their location in `gameState` matches the current camera selected. The function `displayPresentAnimatronicsOnCamera` will show an animatronic if its current location matches the current camera, and hides it if not. This is called when the monitor flips up, and also when the camera gets changed. The function `hideAnimatronicsOnCamera` hides all animatronics.
- Initializes bonnie, chica, and freddy's location to camera 1a

### 12/28/26
- Added `moveAnimatronic` function to move a specified animatronic to a specified locaiton
- Created temporary system for developing Bonnie's movement. The gameloop calls `checkAnimatronicMovement` which is the function in charge of all animatronic logic. Every 10 seconds (this is a temp value) when Bonnie's `movementTimer` reaches 10 (which increases using the delta time system), it gets Bonnie's possible valid moves and randomly selects one of them and moves bonnie to that location. Eventually, probabilities will be added.
- Added functionality that detects if any animatronic is in the office, and if so kills the player with that animatronics jumpscare when the monitor is flipped down. When `toggleMonitor` is called and the monitor is flipping down, it will check if any animatronics are in the office. If so, `killPlayer(animatronic)` is called which jumpscares the player and ends the game. 
- The funciton `killPlayer` was changed and no longer selects a random animatronic to kill the player. Instead, it is given the animatronic and plays its jumpscare.

# 12/29/26
- Removed the Test Bonnie features to force Bonnie's sprite to appear at the door when b is pressed
- If an animatronic moves, it would display the animatronics on the current selected camera regardless if the monitor is up or down. Now it only shows it if the monitor is up
- If Bonnie's location is leftDoor, his sprite appears at the left door and left window when the light turns on.
- Added functionality that if Bonnie is at the left door and moves away and if the player has the left light turned on, it gets force turned off to show that Bonnie moved
- Added dictionary that holds the animatronic AI levels for each night
- Reordered some elements in the file to always have the animatronics logically in the order of Bonnie, Chica, Foxy, Freddy, due to abc order
- Initializes all animatronic AI at the start of each night to the respective night that was selected.
- Refactored `checkAnimatronicsMovements` to split up all animatronic logic into separate functions. Function `handleBonnieLogic` will handle all Bonnie logic.
- Changed Bonnie's logic to now take into account his AI level. Once his movement timer threshold is reached, a random number 1-20 will be generated, and if this number is less than his AI level, he will randomly move to a valid location.
- Added function `updateAnimatronicAILevelsDueToAdvanceHour` that increases animatronic AI levels when the hour advances for certain hours. At 2am, Bonnie's AI level increases by 1. At 3am, Bonnie, Chica, Foxy's AI level increases by 1. At 4am, Bonnie, Chica, Foxy's AI level increases by 1. This function is called within `advanceHour`
- Separated Bonnie's logic for when he is at any location except the left door/office. When Bonnie is at any other location, if he has a successful movement, he will randomly go to a valid location. If Bonnie is at the left door and if the left door is open, he will ALWAYS go into the office at the next successful movement opportunity. If Bonnie is at the leftDoor and the left door is closed, he will ALWAYS go back to 1b at the next successful movement opportunity.


## **Problems and Solutions**

### Button Sprite Hitbox Overlap 7/9/26
**Problem**: All the buttons were imported into the project while being on their own full sized 1280 x 720 canvases. Although the backgrounds were transparent, their hitboxes were the size of the entire canvas, so they overlapped each other and only the top button layer could receive a click event. 

**Solution:** I went back into Procreate and cropped the canvas around every sprite so that their hitboxes only included the sprite, which would guarentee no overlapping.

### Door Animation Clipping Through Wall 7/9/26
**Problem:** The door sliding up animation goes in front of the wall and isn't hidden "inside the wall".

**Solution:** I cut out the piece of the background wall directly above the door and overlayed it in front of the door layer, that way when the door moves upward, it is "in the wall".

### Monitor Animation Blocking and Allowing Clicks 7/12/26
**Problem:** The monitor animation starts with a fully transparent frame. This frame technically overlaps the buttons so the player cannot click the buttons, when they should be able to. Then, when the monitor is flipped up, the monitor needs to block clicks from passing through it.

**Solution:** I used CSS to switch pointer-events to "all" when the monitor was up, in order to block clicks from passing through the monitor. When the monitor went down and it was the transparent frame, I changed pointer-events to "none" to allow clicks to go through that layer.

### Montor Button Overlapping Monitor Animation 7/12/26
**Problem:** When the monitor is flipped upward, the animation must go ontop of the monitor button, but when it is finished, the monitor button must reappear on top of the monitor so that the player can close it.

**Solution:** The z-index controls layering. I gave the monitor button a z-index of 10 and the monitor animation a z-index of 20 so it will be overtop of the monitor button. Then after the monitor aniamation stops, the monitor button gets a z-index of 30 so it reappears ontop. Then when the monitor is closed, the monitor button's z-index is reset back to 10.

### Monitor Animation Bugged On GitHub Pages 7/14/26
**Problem:** When I use the live server, the monitor animation works perfectly fine. However when I push to GitHub and go on pages, it skips from the first frame to the last frame. In Inspect Elements > Network it shows almost all of the frames as status: (canceled).

**Solution:** The reason for the the animation being different is that GitHub Pages had to request the images, while live server already had them. When GitHub pages would fetch an image, it would get interupted by the next frame's request so that is what caused them to be (canceled). To fix this, I added a preloading function, which goes through each frame and preloads them into an Image object so that when its time to do the animation, the frames do not need to be retrieved.

### Monitor Button Glitchy and Too Sensitive 7/28/26
**Problem:** When the mouse hovers over the monitor button, the animation starts playing which covers the mouse button. Then after the animation, the z-index of the mouse button is increased to overlay it overtop of the monitor interface. If the player keeps their mouse on the button during this time, it will activate the button and close the monitor prematurely.

**Solution:** I added a hitbox around the button to act as the input instead of the actual button sprite. I then switch the monitor open/close functionality from the sprite to the hitbox, and made it so when the cursor hovers over the hitbox, it activates the animation and hides the button sprite. Furthermore, the button sprite will only reappear once the cursor leaves the hitbox. This fixes the issue of if the player leaves the mouse over the button sprite after the animation finishes.

### Camera UI Appears Before Monitor Animation Finishes 7/21/26
**Problem:** When the `flipMonitorUp` function is run, it would call the `playMonitorAnimationUp` function and then the next line call `showCameraUI`. However, the camera UI would appear before the animation was finished.

**Solution:** I used a callback function, which means that I passed the `showCameraUI` function into the `playMonitorAnimationUp` function so it will run it after the animation is done. This also allows me to pass in other functions to make other UI appear after the animation finishes (such as a Night Select menu or Options menu).

### Game Elements Appear on Title Screen after Game Ends 12/17/26
**Problem:** When the night reached 6am, the screen transitions to the night complete screen, then to the title screen. When this happens, the gameWorld Ui such as the current night text, time text appears. Also, if you leave the mouse in the monitor button hitbox, it will allow the monitor button to appear in the title screen.

**Solution:** I used `hideUserInterface`, `hideMonitorButton`, `initializeMonitor` and `hideCameraUI` to hide all of the game elements. Additionally, in the `mouseLeaveMonitorButtonHitboxEvent` function, I made it so it only shows the monitor if the current screen is in the gameWorld.


## **Needs Fixed / Changed**
- [ ] Bonnie and Chica's appearance in the office are controlled by "b" and "c" instead of game logic
- [ ] Screen needs resized and properly scaled for any device
- [x] Monitor flip animation needs to work properly on GitHub Pages
- [ ] Replace temporary camera images with real ones
- [ ] Add the "You" text in the camera map
