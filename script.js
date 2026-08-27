/* VARIABLES */
let eyeWidth = 50;
let eyeHeight = 40;
let pupilWidth = 22;
let pupilHeight = 25;
let bangsWidth = 70;
let bangsHeight = 70;



/* SETUP RUNS ONCE */
function setup() {
  //sets the screen size
  createCanvas(400,400); 

  //sets the background color
  background("#b3d1ff");
}

/* DRAW LOOP REPEATS */
function draw() {
  angleMode(DEGREES);
  rectMode(CENTER);


  //Face
  fill("#f9cb9cff");
  ellipse(width / 2, height / 2, 175, 200);


  //Hair
  fill("#331a00")
  push();                 
  translate(145, 180);    
  rotate(110);             
  arc(0, 0, 200, 100, 0, 180);  
  pop();                  

  push();                
  translate(260, 180);    
  rotate(70);             
  arc(0, 0, 190, 110, 180, 0);  
  pop();                  

  push();                
  translate(140, 270);    
  rotate(60);            
  arc(0, 0, 90, 80, 0, 180);  
  pop();                  

  push();                
  translate(120, 320);    
  rotate(110);            
  arc(0, 0, 90, 90, 180, 0);  
  pop();                 

  push();               
  translate(258, 270);   
  rotate(130);            
  arc(0, 0, 90, 80, 180, 0);
  pop();
  
  arc(200, 115, 140, 80, 180, 0);
    
  push();                 
  translate(230, 135);   
  rotate(30);             
  arc(0, 0, 70, 40, 180, 0);  
  pop();
  


    //Eyes
  if (mouseIsPressed) {
    //Eyes closed
    fill(0);
    ellipse(170,170,eyeWidth,eyeHeight/8);
    ellipse(230,170,eyeWidth,eyeHeight/8);

  } else {
    //Eyes open
  fill("#ffffff");
  ellipse(170, 170, eyeWidth, eyeHeight);
  ellipse(230, 170, eyeWidth, eyeHeight);
    //Pupils
  fill("#4d2800");
  ellipse(170, 172, pupilWidth, pupilHeight);
  ellipse(230, 172, pupilWidth, pupilHeight);
  //Eye lids
  fill(0);
  arc(170, 168,eyeWidth, eyeHeight, 180, 0);
  arc(230, 168,eyeWidth, eyeHeight, 180, 0);
   //Smaller pupils
  fill(0);
  circle(170, 172, 10);
  circle(230, 172, 10);
   //Highlight pupil
  fill("#ffffff");
  circle(172, 171, 4);
  circle(232, 171, 4);
    
  }

   //Bangs
  fill("#331a00")
  arc(140,130, bangsWidth, bangsHeight, 290, 110);
  arc(170, 128, bangsWidth, bangsHeight, 280, 100);

  
  //Eyebrow
  push();
  strokeWeight(4);
  stroke("#472704");
  line(208, 145, 245, 145);
  line(245, 145, 260, 155);
  pop();
  

   //Mole
  circle(205, 155, 1);

   //Nose
  line(200, 192, 195, 205);
  line(195, 205, 205, 208);
  
   //Mouth
  fill("#ff9999");
  arc(200, 230, 50, 50, 0, 180);


  //Text
  fill("#000000");
  textSize(15);
  text("''And here's to the fools who dream crazy as they \n may seem. Here's to the hearts that break. \n Heres to the mess we make.''    - LA LA LAND", 20, 20);


  //Directions for mouse press
  text("Click to see me blink", 230, 380);
  
}
  
