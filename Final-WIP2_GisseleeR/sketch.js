/*
Gisselee Rivera
Title: Cute Cat 
Instructions: Click to make eyes blink,
ears wiggle. Use left and right arrow keys
to switch between cats. Press 'F' to change 
face expressions.
*/
//Variables
let cuteCat;
let earX = 265;
//et earY = 270;
//let wiggleSpeed = 6;

//Lists
let allFurcolors = [];
let allEyecolors = [0];
let catExpressions = [0]; 
let expressionIndex = 0;
let eyeColorIndex = 0;
let furColorIndex = 0;

function setup() {
  createCanvas(1000, 1000);

allFurcolors[0] = color("white");
allFurcolors[1] = color(135, 112, 112);
allFurcolors[2] = color(227, 162, 102);
allFurcolors[3] = color(28, 12, 3);

//Make the Cat's eye color

allEyecolors[0] = color("white");
allEyecolors[1] = color(67, 138, 63);
allEyecolors[2] = color(108, 170, 240);
allEyecolors[3] = color(207, 186, 109);

//Cat's facial expression
catExpressions[0] = "neutral";
catExpressions[1] = "happy";
catExpressions[2] = "angry";
catExpressions[3] = "surprised";

//Make the Cute Cat
cuteCat = new Cat();
}

function draw() {
  background(198, 235, 245);

//Draw the cat
cuteCat.display();
}


//Create class for cat
class Cat{
  constructor(){
  //Cat's fur colors
    this.innerEarColor = color(191, 130, 170);
    this.furColor = allFurcolors[furColorIndex];
    this.earColor = allFurcolors[furColorIndex]; 
    this.blushColor = color(232, 128, 185); 

  //Cat's ear position
    //this.x = x;
  }

  display(){
// Cat's outer ears
  fill(allFurcolors[furColorIndex]);
  stroke("black");
  strokeWeight(3);
 
  triangle(265, 270, 300, 140, 390, 240);
  triangle(410, 240, 500, 140, 535, 270);

  //Cat's inner ears
  fill(this.innerEarColor);
  triangle(290, 250, 307, 170, 355, 235);
  triangle(445, 235, 493, 170, 510, 250);
  
  //Cat's head
  fill(allFurcolors[furColorIndex]);
  ellipse(400, 330, 300, 270);

  // Cat's Nose
      fill(232, 128, 185);
      triangle(390, 370, 410, 370, 400, 380); 
  //Expressions
  this.drawExpression();  
}

//Method #1: If statements to draw each expression
  drawExpression(){
    if(catExpressions[expressionIndex] == "neutral" ){
      //Eyes
      fill(allEyecolors[eyeColorIndex]);
      ellipse(350, 330, 20, 30);
      ellipse(450, 330, 20, 30);

      //Mouth
      stroke("black");
      line(400, 380, 400, 395);
      line(400, 395, 390, 400);
      line(400, 395, 410, 400);
    }
    else if (catExpressions[expressionIndex] == "happy"){
      //Eyes
      fill(allEyecolors[eyeColorIndex]);
      ellipse(350, 330, 20, 30);
      ellipse(450, 330, 20, 30);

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
      fill(allEyecolors[eyeColorIndex]);
      ellipse(350, 330, 20, 30);
      ellipse(450, 330, 20, 30); 
      line(335, 310, 365, 320);
      line(435, 320, 465, 310);

      //Mouth 
      strokeWeight(3);
      noFill();
      line(400, 380, 400, 395);
      arc(400, 405, 30, 20, PI, TWO_PI);
    }
    else if(catExpressions[expressionIndex] == "surprised"){
      //Eyes
      fill(allEyecolors[eyeColorIndex]);
      ellipse(350, 330, 20, 30);
      ellipse(450, 330, 20, 30); 
      line(335, 310, 365, 303);
      line(435, 303, 465, 310);

      //Mouth
      fill(80, 35, 35);
      stroke("black");
      strokeWeight(3);
      ellipse(400, 405, 20, 25);
    }
  }
}

function keyPressed(){
// 'E/e' to change face expressions
  if(key == 'e' || key == 'E'){
    expressionIndex++;
    if(expressionIndex >= catExpressions.length){
      expressionIndex = 0;
    }
  }
// 'C/c' to change eye color
  if(key == 'c' || key == 'C'){
    eyeColorIndex++;
    if(eyeColorIndex >= allEyecolors.length){
      eyeColorIndex = 0;
    }
  }
// 'F/f' to change fur color
  if(key == 'f' || key == 'F'){
    furColorIndex++;
    if (furColorIndex >= allFurcolors.length){
      furColorIndex = 0;
    }
  }
}