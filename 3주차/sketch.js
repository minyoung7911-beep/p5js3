// ======================
// 애니메이션 제어 변수
// ======================
let eyeOpen = true;
let blinkTimer = 0;
let blinkSpeed = 60;
let headAngle = 0;
let angleDir = 1;
let mouthSmile = true;
let frameCountForGif = 0;
let saveGifFlag = false;

// 눈동자 이동용
let pupilOffsetX = 0;

function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
}

function draw() {
  background(245);

  // 눈동자 좌우 위치 (마우스 X)
  pupilOffsetX = map(mouseX, 0, width, -5, 5);

  // 깜빡 속도 (마우스 Y)
  blinkSpeed = int(map(mouseY, 0, height, 20, 120));
  blinkTimer++;
  if (blinkTimer % blinkSpeed === 0) eyeOpen = !eyeOpen;

  // 머리 까딱
  headAngle += 0.2 * angleDir;
  if (headAngle > 5 || headAngle < -5) angleDir *= -1;

  // 머리 흔들림 강화 (마우스 클릭)
  let angleOffset = mouseIsPressed ? sin(frameCount) * 2 : 0;

  push();
  translate(width / 2, height / 2);
  rotate(headAngle + angleOffset);
  translate(-width / 2, -height / 2);

  drawHairBack();
  drawHairTop();
  drawFace();
  drawEars();
  drawBlush();
  drawEyes();
  drawEyebrows();
  drawNose();
  drawHairFront();
  drawClothes();
  drawNecklace();
  pop();

  // 🌟 입술은 절대 좌표로 화면 중심에 그림
  drawMouth();

  // GIF 저장용
  if (saveGifFlag) {
    frameCountForGif++;
    if (frameCountForGif === 600) { // 10초 @60fps
      saveGifFlag = false;
      saveGif('caricature_final.gif', 10);
    }
  }
}

// ======================
// 키보드 인터랙션
// ======================
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGifFlag = true;
    frameCountForGif = 0;
  }
  if (key === 'm' || key === 'M') mouthSmile = !mouthSmile;
  if (keyCode === UP_ARROW) headAngle += 2;
  if (keyCode === DOWN_ARROW) headAngle -= 2;
}

// ======================
// 눈
// ======================
function drawEyes() {
  let eyeY = 190;
  fill(255);
  ellipse(270, eyeY, 32, 20);
  ellipse(330, eyeY, 32, 20);

  if (eyeOpen) {
    fill(0);
    ellipse(270 + pupilOffsetX, eyeY, 16, 16);
    ellipse(330 + pupilOffsetX, eyeY, 16, 16);

    fill(255);
    ellipse(266 + pupilOffsetX, eyeY - 4, 4, 4);
    ellipse(326 + pupilOffsetX, eyeY - 4, 4, 4);
  } else {
    fill(0);
    stroke(0);
    strokeWeight(2);
    line(262, eyeY, 278, eyeY);
    line(322, eyeY, 338, eyeY);
    noStroke();
  }
}

// ======================
// 입 (절대좌표, 확실히 보이는 웃는 입)
// ======================
function drawMouth() {
  let x = 300;
  let y = 250;
  let smileOffset = sin(frameCount * 0.2) * 2; // 자연스러운 움직임

  if (mouthSmile) {
    fill(220, 50, 70);       // 입술 색
    stroke(150, 30, 50);     // 테두리
    strokeWeight(3);
    arc(x, y + smileOffset, 30, 10, 80, PI, CHORD); // 가로60, 세로25
  } else {
    stroke(150, 30, 50);
    strokeWeight(3);
    line(x - 25, y, x + 25, y);
  }
}

// ======================
// 캐리커처 함수
// ======================
function drawFace() {
  noStroke();
  fill('#fff4e6');
  ellipse(300, 200, 120, 160);
}

function drawEars() {
  fill('#fff4e6');
  ellipse(235, 200, 20, 30);
  ellipse(365, 200, 20, 30);
}

function drawBlush() {
  fill(255, 170, 180, 150);
  ellipse(260, 215, 18, 12);
  ellipse(340, 215, 18, 12);
}

function drawEyebrows() {
  stroke(50);
  strokeWeight(3);
  line(250, 170, 285, 170);
  line(315, 170, 350, 170);
  noStroke();
}

function drawNose() {
  stroke(120, 90, 80);
  strokeWeight(1.2);
  line(300, 200, 300, 210);
  noStroke();
}

function drawHairBack() {
  noStroke();
  fill(40, 20, 10);
  beginShape();
  vertex(220, 120);
  bezierVertex(200, 200, 200, 320, 230, 370);
  bezierVertex(270, 410, 330, 410, 370, 370);
  bezierVertex(400, 320, 400, 200, 380, 120);
  endShape(CLOSE);
}

function drawHairTop() {
  noStroke();
  fill(40, 20, 10);
  beginShape();
  vertex(310, 220);
  bezierVertex(100, 100, 300, 70, 380, 110);
  bezierVertex(400, 500, 300, 201, 220, 100);
  endShape(CLOSE);
}

function drawHairFront() {
  fill(40, 20, 10);
  beginShape();
  vertex(260, 120);
  bezierVertex(180, 140, 230, 200, 240, 300);
  bezierVertex(245, 330, 255, 330, 265, 310);
  bezierVertex(260, 250, 255, 180, 260, 140);
  endShape(CLOSE);

  beginShape();
  vertex(340, 120);
  bezierVertex(430, 140, 370, 200, 360, 300);
  bezierVertex(355, 330, 345, 330, 335, 310);
  bezierVertex(340, 250, 345, 180, 340, 140);
  endShape(CLOSE);
}

function drawClothes() {
  fill(20, 30, 80);
  beginShape();
  vertex(220, 280);
  vertex(380, 280);
  vertex(370, 400);
  vertex(230, 400);
  endShape(CLOSE);

  fill('#fff4e6');
  triangle(270, 280, 330, 280, 300, 320);
}

function drawNecklace() {
  let x = 300;
  let y = 280;
  let pearls = 11;
  fill(255);
  stroke(200);
  strokeWeight(0.5);

  for (let i = 0; i < pearls; i++) {
    let px;
    let py;
    if (i <= pearls / 2) {
      px = x - 40 + (i * 8);
      py = y + (i * 7);
    } else {
      px = x + (i - pearls / 2) * 8;
      py = y + (pearls - i - 1) * 7;
    }
    ellipse(px, py, 10, 10);
  }

  noStroke();
  fill(255);
  ellipse(x, y + 50, 14, 14);
}

