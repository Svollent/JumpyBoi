
export function drawStartGame() {

  //character
  fill(250, 0, 0);
  rect(40, 0, 320, 380, 200);
  stroke(0, 80, 130);
  strokeWeight(4);
  fill(0, 150, 250);
  rect(100, 67, 200, 100, 200);
  noStroke();
  fill(250);
  rect(120, 75, 67, 40, 200);

  //start screen
  fill(50, 50, 125);
  noStroke(0);
  rect(25, 125, 350, 300);
  fill(75, 75, 150);
  rect(50, 150, 300, 250);
  circle(360, 140, 15, 15);
  circle(360, 410, 15, 15);
  circle(40, 140, 15, 15);
  circle(40, 410, 15, 15);
  fill(250);
  textFont("Comic Sans MS");
  textSize(42);
  textAlign(CENTER, CENTER);
  text("JUMPY BOI!", 200, 225);
  fill(150, 50, 100);
  rect(75, 300, 250, 75);
  fill(255);
  textFont("Comic Sans MS");
  textSize(42);
  textAlign(CENTER, CENTER);
  text("Start game", 200, 340);


}

function mouseClicked(){

    xpos = mouseX >= 75 && mouseX <= 325;
    ypos = mouseY >= 300 && mouseY <= 375;
    xpos2 = 
    ypos2

    if (xpos && ypos && gamestart == true){
      startgame = false;
    }
  }