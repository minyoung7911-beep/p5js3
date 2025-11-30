function setup() {
  createCanvas(600, 400);
  background(245);

  drawHairBack();
  drawHairTop();
  drawFace();
  drawEars();
  drawBlush();
  drawEyes();
  drawEyebrows();
  drawNose();
  drawMouth();
  drawHairFront();

  drawClothes();   // 옷 먼저 그리기
  drawNecklace();  // 목걸이 옷 위에
}

// 얼굴형
function drawFace() {
  noStroke();
  fill('#fff4e6');
  ellipse(300, 200, 120, 160);
}

// 귀
function drawEars() {
  fill('#fff4e6');
  ellipse(235, 200, 20, 30);
  ellipse(365, 200, 20, 30);
}

// 볼터치
function drawBlush() {
  fill(255, 170, 180, 150);
  ellipse(260, 215, 18, 12);
  ellipse(340, 215, 18, 12);
}

// 눈
function drawEyes() {
  let eyeY = 190;

  fill(255);
  ellipse(270, eyeY, 32, 20);
  ellipse(330, eyeY, 32, 20);

  fill(0);
  ellipse(270, eyeY, 16, 16);
  ellipse(330, eyeY, 16, 16);

  fill(255);
  ellipse(266, eyeY - 4, 4, 4);
  ellipse(326, eyeY - 4, 4, 4);

  stroke(0);
  strokeWeight(1.5);
  line(260, eyeY - 10, 255, eyeY - 15);
  line(270, eyeY - 12, 270, eyeY - 18);
  line(280, eyeY - 10, 285, eyeY - 15);
  line(340, eyeY - 10, 345, eyeY - 15);
  line(330, eyeY - 12, 330, eyeY - 18);
  line(320, eyeY - 10, 315, eyeY - 15);
  noStroke();
}

// 눈썹
function drawEyebrows() {
  stroke(50);
  strokeWeight(3);
  line(250, 170, 285, 170);
  line(315, 170, 350, 170);
  noStroke();
}

// 코
function drawNose() {
  stroke(120, 90, 80);
  strokeWeight(1.2);
  line(300, 200, 300, 210);
  noStroke();
}

// 입
function drawMouth() {
  stroke(150, 50, 70);
  strokeWeight(2);
  noFill();
  arc(300, 240, 35, 20, 0, PI);
  noStroke();
}

// 머리 뒤 (긴 머리 흐름)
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

// 머리 꼭대기 덮기 (자연스럽고 넓게)
function drawHairTop() {
  noStroke();
  fill(40, 20, 10);

  beginShape();
  vertex(310, 220);
  bezierVertex(100, 100, 300, 70, 380, 110);
  bezierVertex(400, 500, 300, 201, 220, 100);
  endShape(CLOSE);
}

// 앞머리, 옆머리 (가르마 포함)
function drawHairFront() {
  fill(40, 20, 10);

  // 왼쪽 옆머리
  beginShape();
  vertex(260, 120);
  bezierVertex(180, 140, 230, 200, 240, 300);
  bezierVertex(245, 330, 255, 330, 265, 310);
  bezierVertex(260, 250, 255, 180, 260, 140);
  endShape(CLOSE);

  // 오른쪽 옆머리
  beginShape();
  vertex(340, 120);
  bezierVertex(430, 140, 370, 200, 360, 300);
  bezierVertex(355, 330, 345, 330, 335, 310);
  bezierVertex(340, 250, 345, 180, 340, 140);
  endShape(CLOSE);

  // 앞머리 가르마 덮개
  beginShape();
  vertex(290, 110);
  endShape(CLOSE);
}

// 옷: 남색 브이넥 셔츠
function drawClothes() {
  fill(20, 30, 80);
  beginShape();
  vertex(220, 280);
  vertex(380, 280);
  vertex(370, 400);
  vertex(230, 400);
  endShape(CLOSE);

  // 브이넥
  fill('#fff4e6');
  triangle(270, 280, 330, 280, 300, 320);
}

// 진주 목걸이 (V자 모양)
function drawNecklace() {
  let x = 300;
  let y = 280;
  let pearls = 11;
  fill(255);
  stroke(200);
  strokeWeight(0.5);

  // V자 형태 좌표 계산해 진주 배치
  for (let i = 0; i < pearls; i++) {
    let px;
    let py;

    if (i <= pearls / 2) {
      // 왼쪽 선
      px = x - 40 + (i * 8);
      py = y + (i * 7);
    } else {
      // 오른쪽 선
      px = x + (i - pearls / 2) * 8;
      py = y + (pearls - i - 1) * 7;
    }
    ellipse(px, py, 10, 10);
  }

  noStroke();
  fill(255);
  ellipse(x, y + 50, 14, 14); // V자 끝 펜던트
}
