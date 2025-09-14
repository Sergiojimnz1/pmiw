// Sergio Jiménez / comisión 1 / 95898754
// Nombre de la obra: "RESPIRACIÓN ÓPTICA"
// Link video: https://www.youtube.com/watch?v=4kKdnssLRuQ

let img1;
let distanciaX;
let respirando = false;

function preload() {  
  img1 = loadImage("03.jpg"); 
}

function setup() {
  createCanvas(800, 400); 
  distanciaX = 400;
}

function draw() {
  background(0);
  image(img1, 0, 0, 400, 400);

  for (let i = 0; i < 8; i++) {
    stroke(120);
    strokeWeight(15);
    line(width / 2, i * (height / 7), width, i * (height / 7));
    line(i * (distanciaX / 7) + 400, 0, i * (distanciaX / 7) + 400, height);
  }

  let tamActual = respirando ? tam(mouseX) : 20;

  circulos(tamActual, color(255));
}

function circulos(tam, c) {
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 8; y++) {
      let posX = x * (distanciaX / 7) + 400;
      let posY = y * (height / 7);

      let d = dist(mouseX, mouseY, posX, posY);

      let r = (frameCount + x * 30) % 256;
      let g = (frameCount + y * 60) % 256;
      let b = (frameCount + x * 30 + y * 60) % 256;

      if (d < tam * 5) {
        fill(r, g, b);
      } else {
        fill(c);
      }
      noStroke();
      ellipse(posX, posY, tam, tam);
    }
  }
}

function tam(posMouseX) {
  let duracion = map(posMouseX, 0, width, 200, 20);
  let t = frameCount % int(duracion);
  if (t > duracion / 2) {
    t = duracion - t;
  }
  return map(t, 0, duracion, 5, 50);
}

function mousePressed() {
  respirando = !respirando;
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    respirando = false;
    distanciaX = 400;
  }
}

