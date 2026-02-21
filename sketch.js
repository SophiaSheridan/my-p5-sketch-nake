//Nake Walks Away by Sophia Sheridan
let textAlpha = 255; 

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(255, 5);
  frameRate(10); 
}

function draw() {
  // background lines
  if (frameCount < 60) {
    let myLine = createLine(); 
    drawLine(myLine);
  }
  
  // screen wipe
  if (frameCount == 50) {
    background(255, 5); 
  }

  // Stop lines display Resist, Erase
  if (frameCount > 50) {
    background(255, 20); 
    
    showResistance();
    textAlpha = textAlpha - 2; 
  }

  //invisible stop 
  if (textAlpha < 0) {
   noLoop();
  }
}


function showResistance() {
  fill(255, 0, 0, textAlpha); 
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(120);
  text("RESIST", width / 2, height / 2);
}

function createLine() {
  // coordinates for lines
  let lineData = {
    x1: random(width),
    y1: random(height),
    x2: random(width),
    y2: random(height),
    lineColor: color(0, 0, 0, 150)
  };
  return lineData;
}

function drawLine(l) {
  stroke(l.lineColor);
  strokeWeight(1);
  line(l.x1, l.y1, l.x2, l.y2);
}