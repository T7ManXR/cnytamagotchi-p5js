// Snake Tamagotchi in Chinese New Years Theme
var screen = 0; // Tracks the current screen (0: Start, 1: Story, 2: Snake Tamagotchi)
let button1, button2, buttonFood, buttonMenu; // Buttons for different actions
let xpos = 100, ypos = 100; // Snake's starting position
let snake, snakesleep; // Snake images (active and sleeping states)
let start = false, foodCollected = false, sleeping = false; // Game states
let foods = []; // Stores food emoji positions
const foodEmojis = ["🐦‍⬛", "🐸", "🐿️", "🦎", "🐀"]; // List of food emojis

// Load the snake images
function preload() {
  snake = loadImage('https://i.imgur.com/6KNr1nf.png'); // Active snake
  snakesleep = loadImage('https://i.imgur.com/w0M03vJ.png'); // Sleeping snake
}

// Setup the canvas and add the start button
function setup() {
  createCanvas(520, 600);
  StartButton(); // Initialize the Start Game button
}

// Function to create Start Game button
function StartButton() {
  if (!button1) {
    button1 = createButton('Start Game');
    button1.position(width / 4, (height * 3.5) / 4);
    button1.size(300, 50);
    button1.mousePressed(startGame); // Moves to the story screen
  }
}

// Function to start the game by moving to the story screen
function startGame() {
  screen = 1;
  start = true; // Mark game as started
  button1.remove();
  button1 = null; // Remove button reference
}

// Function to move from the story screen to the main game
function mainGame() {
  screen = 2;
  if (button2) {
    button2.remove();
    button2 = null;
  }
}

// Main draw loop to display the correct screen
function draw() {
  if (screen === 0) startscreen(); // Show the start screen
  else if (screen === 1) storyscreen(); // Show the story screen
  else if (screen === 2) snakescreen(); // Show the game screen
}

// Start screen: Displays the title and start button
function startscreen() {
  background('firebrick');
  textAlign(LEFT, BASELINE); // Reset text alignment to default
  fill('green');
  noStroke();
  rect(50, 50, 420, 70, 10); // Green title background
  fill('gold');
  textSize(50);
  textStyle(BOLD);
  textFont('Comic Sans MS');
  text('CNY Tamagotchi', 60, 100);
  textSize(40);
  textStyle(ITALIC);
  text('Year of The Snake', 80, 175);

  image(snake, 100, 200, 300, 300); // Display snake image

  // Ensure the Start button reappears if returning to the menu
  if (!button1) {
    StartButton();
  }
}


// Story screen
function storyscreen() {
  background('firebrick');
  textAlign(LEFT, BASELINE); // Reset text alignment to default
  fill('green');
  noStroke();
  rect(50, 50, 420, 70, 10);
  fill('gold');
  textSize(50);
  textStyle(BOLD);
  textFont('Comic Sans MS');
  text('About the Game', 60, 100);
  textSize(20);
  textLeading(30);
  text('Hello players, this is a retro-style colored\nTamagotchi game experience where you will\nbe interacting with your virtual pet snake,\nSlither. This snake could be your zodiac if\nyou were born in 2001 or twelve years apart\nfrom it, as we celebrate the Chinese New\nYear Holiday. Slither can be moved around\nthe canvas with WASD on your keyboard\nonly, and food & sleep motivations can be\nactivated through a mouse click. You can\nrestart the game if there are any issues.', 50, 175);
  // Next button
  if (!button2) {
    button2 = createButton('Next');
    button2.position(width / 4, height * 3.5 / 4);
    button2.size(300, 50);
    button2.mousePressed(mainGame);
  }
}

// Snake Tamagotchi screen
function snakescreen() {
  background('firebrick');

  if (sleeping) {
    background('darkslateblue');
    fill('gold');
    textAlign(CENTER, CENTER); // Center text only in sleep mode
    textSize(30);
    text('Slither is Full and Asleep\n\nDouble-click Slither\nto restart the game', width / 2, height / 4);
    image(snakesleep, width / 2 - 100, height / 2.5, 200, 200); // Center sleeping snake
    if (buttonFood) buttonFood.attribute('disabled', true); 
    if (buttonMenu) buttonMenu.attribute('disabled', true);
    return; // Prevent movement while sleeping
  }
  // Reset text alignment for snake screen
  textAlign(LEFT, BASELINE);

  let leftEdge = -50, rightEdge = width - 150, topEdge = 0, bottomEdge = height - 250;

  // Move the snake using WASD within bounds
  if (keyIsPressed) {
    if (key === 'w' && ypos > topEdge) ypos -= 10;
    if (key === 's' && ypos < bottomEdge) ypos += 10;
    if (key === 'a' && xpos > leftEdge) xpos -= 10;
    if (key === 'd' && xpos < rightEdge) xpos += 10;
  }

  // Draw Slither at current position
  image(snake, xpos, ypos, 200, 200);
  
  // Draw food emojis
  for (let i = 0; i < foods.length; i++) {
    textSize(40);
    text(foods[i].emoji, foods[i].x, foods[i].y);
  }

  // Check if the snake collides with any food
  for (let i = foods.length - 1; i >= 0; i--) {
    let d = dist(xpos + 100, ypos + 100, foods[i].x, foods[i].y);
    if (d < 50) {
      foods.splice(i, 1); // Remove food when eaten
    }
  }
  
  // Activate sleep mode if food was collected and all food is eaten
  if (foodCollected && foods.length === 0) {
    sleeping = true;
  }

  // Motivation and menu button
  if (!buttonFood) {
    buttonFood = createButton('🐍 Collect Food');
    buttonFood.position(10, height - 70);
    buttonFood.size(width / 2, 75);
    styleButton(buttonFood);
    buttonFood.mousePressed(collectFood);
  }

  if (!buttonMenu) {
    buttonMenu = createButton('🏮 Main Menu');
    buttonMenu.position(width / 2, height - 70);
    buttonMenu.size(width / 2, 75);
    styleButton(buttonMenu);
    buttonMenu.mousePressed(MainMenu);
  }
}

// Add hover effect
function styleButton(button) {
  button.style('background-color', 'gold');
  button.style('border', '2px solid black');
  button.style('font-family', 'Comic Sans MS');
  button.style('font-size', '24px');
  button.style('color', 'black');
  button.style('text-decoration', 'none');

  // Hover effects
  button.mouseOver(() => {
    button.style('text-decoration', 'underline');
  });

  button.mouseOut(() => {
    button.style('text-decoration', 'none');
  });
}

// When "Collect Food" is clicked
function collectFood() {
  foods = [];
  let numFood = Math.floor(random(10, 20));
  for (let i = 0; i < numFood; i++) {
    foods.push({
      x: random(50, width - 50),
      y: random(50, height - 150),
      emoji: random(foodEmojis),
    });
  }
  foodCollected = true; // Track that food has been collected
  sleeping = false; // Reset sleep mode

  if (buttonFood) {
    buttonFood.removeAttribute('disabled'); // Enable Collect Food button again
  }
}
// Restart the game ONLY if snake is double-clicked
function doubleClicked() {
  if (sleeping) {
    let snakeBounds = {left: width / 2 - 100, right: width / 2 + 100, top: height / 2.5, bottom: height / 2.5 + 200};
    if (mouseX > snakeBounds.left && mouseX < snakeBounds.right && mouseY > snakeBounds.top && mouseY < snakeBounds.bottom) {
      restartGame();
    }
  }
}

// Restart the game completely
function restartGame() {
  screen = 0;
  foods = [];
  foodCollected = false;
  sleeping = false;

  if (buttonFood) buttonFood.remove();
  if (buttonMenu) buttonMenu.remove();
  buttonFood = buttonMenu = null;

  StartButton();
}

// When "Main Menu" is clicked
function MainMenu() {
  restartGame();
}