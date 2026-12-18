/*
Gisselee Rivera
Title: Cute Cat 
Instructions: Click to make eyes blink,
ears wiggle. Use left and right arrow keys
to switch between cats. Press 'F' to change 
face expressions.
*/
// Variables
let cuteCat;
let cuteFont;
let blinking = false;
let gameStart = false;

// Lists
let allFurcolors = [];
let allEyecolors = [0];
let catExpressions = [0]; 
let expressionIndex = 0;
let eyeColorIndex = 0;
let furColorIndex = 0;

function preload(){
  cuteFont = loadFont("Fredoka-Regular.ttf");
}
function setup() {
  createCanvas(1000, 1000);
  textFont(cuteFont);

allFurcolors[0] = color("white");
allFurcolors[1] = color(135, 112, 112);
allFurcolors[2] = color(227, 162, 102);
allFurcolors[3] = color(28, 12, 3);

// Make the Cat's eye color

allEyecolors[0] = color("white");
allEyecolors[1] = color(67, 138, 63);
allEyecolors[2] = color(108, 170, 240);
allEyecolors[3] = color(207, 186, 109);

//C at's facial expression
catExpressions[0] = "neutral";
catExpressions[1] = "happy";
catExpressions[2] = "angry";
catExpressions[3] = "surprised";

// Make the Cute Cat
cuteCat = new Cat();
}

function draw() {
  background(198, 235, 245);

  if (gameStart == false){
    startScreen();
  } else {
/*Reference for push, translate and pop: 
“pop().” p5.js, https://p5js.org/reference/p5/pop/.
“push().” p5.js, https://p5js.org/reference/p5/push/.
“translate().” p5.js, https://p5js.org/reference/p5/translate/. */
    push();
    translate(100, 0);
    cuteCat.display();
    pop();
    customizeButtons();
    resetButton();
  }
}
// Starting Screen
function startScreen(){
  textAlign(CENTER, CENTER);
// Start button
fill(39, 88, 207);
stroke("black");
strokeWeight(3);
rect(375, 680, 250, 80, 10);

fill("white");
noStroke();
textSize(30);
text("START", 500, 720);

// Heading
fill("black");
noStroke();
textAlign(CENTER, CENTER);
textSize(50);
text("CUSTOMIZE YOUR CUTE CAT!", 500, 180);

// Instructions
textSize(35);
text("HOW TO PLAY", 500, 350);
textSize(30);
text("CLICK THE BUTTONS TO CHANGE THE CAT'S APPEARANCE", 500, 480);
text("HOLD SPACEBAR TO MAKE THE CAT BLINK", 500, 520);

}
function resetButton(){
  fill(20, 52, 128);
  stroke("black");
  strokeWeight(3);
  rect(400, 800, 200, 60, 10);
  fill("white");
  noStroke();
  textSize(25);
  textAlign(CENTER, CENTER);
  text("RESET", 500, 830);

}
function customizeButtons(){
  // Buttons
  fill(39, 88, 207);
  stroke("black");
  strokeWeight(3);

  rect(100, 600, 200, 60, 10);
  rect(400, 600, 200, 60, 10);
  rect(700, 600, 200, 60, 10);

  // Text
  fill("White");
  noStroke();
  textSize(25);
  textAlign(CENTER, CENTER);

  text("FUR COLOR", 200, 630);
  text("EYE COLOR", 500, 630);
  text("EXPRESSION", 800, 630);

}

// Create class for cat
class Cat{
  constructor(){
  //Cat's fur and eye colors
    this.innerEarColor = color(191, 130, 170);
    this.furColor = allFurcolors[furColorIndex];
    this.earColor = allFurcolors[furColorIndex]; 


  //Cat's ear animation
    this.earWiggle = 0;
    this.earSpeed = 0.08;

  //Cat's whiskers animation
    this.whiskerWiggle = 0;
    this.whiskerSpeed = 0.12;
  }

  display(){
//Reference: “sin().” p5.js, https://p5js.org/reference/p5/sin/.
  this.earWiggle = sin(frameCount * this.earSpeed) * 5;
  this.whiskerWiggle = sin(frameCount * this.whiskerSpeed) * 4;

// Cat's outer ears
  fill(allFurcolors[furColorIndex]);
  stroke("black");
  strokeWeight(3);
 
  triangle(265, 270, 300 + this.earWiggle, 140, 390, 240);
  triangle(410, 240, 500 - this.earWiggle, 140, 535, 270);

  //Cat's inner ears
  fill(this.innerEarColor);
  triangle(290, 250, 307 + this.earWiggle, 170, 355, 235);
  triangle(445, 235, 493 - this.earWiggle, 170, 510, 250);
  
  //Cat's head
  fill(allFurcolors[furColorIndex]);
  ellipse(400, 330, 300, 270);

  // Cat's Nose
      fill(232, 128, 185);
      triangle(390, 370, 410, 370, 400, 380); 

//Cat's whiskers
  stroke("white");
  strokeWeight(3);
  for(let i = 0; i < 3; i++){
    line(290, 350 + i * 12, 220, 335 + i * 25 + this.whiskerWiggle);
    line(510, 350 + i * 12, 580, 335 + i * 25 + this.whiskerWiggle);
  }

  //Expressions
  this.drawExpression();  
}
// Cat's eye interaction to make it blink
drawBlinking(){
  stroke("black");
  strokeWeight(3);
  if(blinking == true){
    line(340, 330, 360, 330);
    line(440, 330, 460, 330);
  } else{
    fill(allEyecolors[eyeColorIndex]);
    ellipse(350, 330, 20, 30);
    ellipse(450, 330, 20, 30);
  }
}
//Method #1: If statements to draw each expression
  drawExpression(){
    if(catExpressions[expressionIndex] == "neutral" ){
      //Eyes
      this.drawBlinking();

      //Mouth
      stroke("black");
      line(400, 380, 400, 395);
      line(400, 395, 390, 400);
      line(400, 395, 410, 400);
    }
    else if (catExpressions[expressionIndex] == "happy"){
      //Eyes
      this.drawBlinking();

      //Mouth
      noFill();
      stroke("black");
      strokeWeight(3);
      line(400, 380, 400, 395);
      arc(387, 395, 25, 20, 0, PI);
      arc(413, 395, 25, 20, 0, PI);
    }  
    else if(catExpressions[expressionIndex] == "angry"){
      //Eyes
      this.drawBlinking();
      line(335, 310, 365, 320);
      line(435, 320, 465, 310);

      //Mouth
      stroke("black"); 
      strokeWeight(3);
      noFill();
      line(400, 380, 400, 395);
      arc(400, 405, 30, 20, PI, TWO_PI);
    }
    else if(catExpressions[expressionIndex] == "surprised"){
      //Eyes
      this.drawBlinking();
      line(335, 310, 365, 303);
      line(435, 303, 465, 310);

      //Mouth
      fill(80, 35, 35);
      stroke("black");
      strokeWeight(3);
      ellipse(400, 405, 20, 25);
    }
  }
// Method #2: Restart the entire game
restart(){
  furColorIndex = 0;
  eyeColorIndex = 0;
  expressionIndex = 0;
  blinking = false;
  gameStart = false;
}
}

function mousePressed(){
  if(gameStart == false){
// Start button
  if(mouseX >= 375 && mouseX <= 625 && mouseY >= 680 && mouseY <= 760){
    gameStart = true;
  }
} else {
// Fur color button
  if (mouseX >= 100 && mouseX <= 300 && mouseY >= 600 && mouseY <= 660){
    furColorIndex++;
    if (furColorIndex >= allFurcolors.length){
      furColorIndex = 0;
    }
  }

// Eye color button
else if (mouseX >= 400 && mouseX <= 600 && mouseY >= 600 && mouseY <= 660){
  eyeColorIndex++;
    if(eyeColorIndex >= allEyecolors.length){
      eyeColorIndex = 0;
    }
  }
// Expression button
else if (mouseX >= 700 && mouseX <= 900 && mouseY >= 600 && mouseY <= 660){
  expressionIndex++;
  if(expressionIndex >= catExpressions.length){
    expressionIndex = 0;
  }
}
// Reset button
else if (mouseX >= 400 && mouseX <= 600 && mouseY >= 800 && mouseY <= 860){
  cuteCat.restart(); 
    }
  }
}

function keyPressed(){
  if (key == " " && gameStart == true){
    blinking = true;
    return false;
  }
}

function keyReleased(){
  if(key == " "){
    blinking = false;
  }
}