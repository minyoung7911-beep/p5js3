let frameCounter = 0;

function setup() {
  createCanvas(300, 200);
  frameRate(20); 
  setTimeout(() => {
    saveGif("dynamic_moon_scene_small.gif", 10, 20);
  }, 500);
}

function draw() {
  frameCounter++;
  
  background(20, 24, 82);


  let moonX = 250 + 5 * sin(radians(frameCounter * 10));
  let moonY = 50 + 3 * cos(radians(frameCounter * 12));
  let moonSize = 75 + 5 * sin(radians(frameCounter * 15));
  fill(255, 255, 100 + 10*sin(radians(frameCounter*8)));
  noStroke();
  ellipse(moonX, moonY, moonSize, moonSize);


  fill(0);
  ellipse(moonX - 15, moonY - 10, 10, 10);
  ellipse(moonX + 15, moonY - 10, 10, 10);


  stroke(0);
  strokeWeight(2);
  noFill();
  arc(moonX, moonY + 5, 40, 30, radians(0), radians(180));


  fill(255, 255, 255, 180);
  noStroke();
  let cloudX = 100 + 15 * sin(radians(frameCounter * 10));
  let cloudW = 100 + 10 * sin(radians(frameCounter * 8));
  let cloudH = 30 + 5 * sin(radians(frameCounter * 6));
  ellipse(cloudX, 75, cloudW, cloudH);


  fill(255);
  noStroke();
  ellipse(50 + 3*sin(radians(frameCounter*50)), 40 + 3*cos(radians(frameCounter*45)), 2 + sin(radians(frameCounter*60)), 2 + sin(radians(frameCounter*60)));
  ellipse(75, 15, 2 + sin(radians(frameCounter*55)), 2 + sin(radians(frameCounter*55)));
  ellipse(200 + 2*sin(radians(frameCounter*50)), 25, 3 + sin(radians(frameCounter*50)), 3 + sin(radians(frameCounter*50)));
  ellipse(175, 75 + 2*cos(radians(frameCounter*45)), 2 + sin(radians(frameCounter*45)), 2 + sin(radians(frameCounter*45)));
  ellipse(140, 100, 3 + sin(radians(frameCounter*40)), 3 + sin(radians(frameCounter*40)));
  ellipse(225, 125, 2 + sin(radians(frameCounter*60)), 2 + sin(radians(frameCounter*60)));
  ellipse(250, 90, 2 + sin(radians(frameCounter*50)), 2 + sin(radians(frameCounter*50)));
  ellipse(150, 25, 2 + sin(radians(frameCounter*55)), 2 + sin(radians(frameCounter*55)));
  ellipse(275, 150, 3 + sin(radians(frameCounter*45)), 3 + sin(radians(frameCounter*45)));
  ellipse(110, 125, 3 + sin(radians(frameCounter*50)), 3 + sin(radians(frameCounter*50)));


  fill(255, 215, 0);
  noStroke();
  triangle(50, 150 + 2*sin(radians(frameCounter*60)), 55, 140 + 2*cos(radians(frameCounter*50)), 60, 150 + 2*sin(radians(frameCounter*55)));
  triangle(100, 125 + 2*sin(radians(frameCounter*50)), 105, 115 + 2*cos(radians(frameCounter*45)), 110, 125 + 2*sin(radians(frameCounter*60)));
  triangle(225, 175 + 2*sin(radians(frameCounter*55)), 230, 165 + 2*cos(radians(frameCounter*50)), 235, 175 + 2*sin(radians(frameCounter*60)));
  triangle(160, 125 + 2*sin(radians(frameCounter*50)), 165, 115 + 2*cos(radians(frameCounter*45)), 170, 125 + 2*sin(radians(frameCounter*55)));


  fill(255, 255, 0);
  noStroke();
  rect(25, 50 + 1*sin(radians(frameCounter*60)), 5 + sin(radians(frameCounter*50)), 5 + sin(radians(frameCounter*50)));
  rect(75, 100 + 1*cos(radians(frameCounter*50)), 6 + sin(radians(frameCounter*60)), 6 + sin(radians(frameCounter*60)));
  rect(125, 150 + 1*sin(radians(frameCounter*55)), 7 + sin(radians(frameCounter*50)), 7 + sin(radians(frameCounter*50)));
  rect(175, 50 + 1*cos(radians(frameCounter*45)), 7 + sin(radians(frameCounter*55)), 7 + sin(radians(frameCounter*55)));
  rect(225, 100 + 1*sin(radians(frameCounter*60)), 6 + sin(radians(frameCounter*50)), 6 + sin(radians(frameCounter*50)));


  fill(20, 82, 20);
  rect(0, 190, 300, 10);

  fill(100 + 10*sin(radians(frameCounter*40)), 100 + 10*sin(radians(frameCounter*35)), 100);
  noStroke();
  triangle(50, 190, 100, 140 + 5*sin(radians(frameCounter*50)), 150, 190);
  triangle(125, 190, 175, 125 + 5*sin(radians(frameCounter*45)), 225, 190);
  triangle(200, 190, 250, 100 + 7*sin(radians(frameCounter*40)), 300, 190);
}




