/*Title: Cute Cat 
Instructions: Click to make eyes blink,
ears wiggle. Use left and right arrow keys
to switch between cats. Press 'F' to change 
face expressions.
*/
let cuteCat;
function setup() {
  createCanvas(800, 800);

//Make the Cat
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
  this.furColor = (41, 30, 28);
  this.earColor = (130, 111, 108); 
  this.blushColor = (232, 128, 185);   
  }
  display(){
  // Cat's outer ears
  fill(this.furColor);
  stroke("black");
  strokeWeight(2);
 
  triangle(265, 270, 300, 140, 390, 240);
  triangle(410, 240, 500, 140, 535, 270);

  //Cat's inner ears
  fill(this.earColor);
  triangle(290, 250, 307, 170, 355, 235);
  triangle(445, 235, 493, 170, 510, 250);

  //Cat's head
  fill(this.furColor);
  ellipse(400, 330, 300, 270);
}
}