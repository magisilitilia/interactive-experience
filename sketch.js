// -------------------------------- GLOBAL VARIABLES --------------------------------------------------//

//set a starting room
let current = "start";

//character & movement
var x = 50;
var y = 50;
var radius = 20;
let dir = "RIGHT"; // Declared to avoid errors

//page size
var pageWidth = 1200;
var pageHeight = 900;

//page location
var pageX = 600;
var pageY = 450;

//starting button location
var buttonStartX = 280;
var buttonStartY = 575;

//starting button size
var buttonW = 200;
var buttonH = 50;


//page helper text
var pageTextX = 900;
var pageTextY = 835;

let showDebug = false; // press D to toggle

// sound
let bgMusic, pageTurnSound, tigerSound, starSound, balloonSound, arrowSound, tailSound,trumpetSound, windSound, hissSound;

const SOURCES_URL = "https://pdimagearchive.org/galleries/style/engraving/random/desc"; // where the art came from
let linkX = 905;
let linkY = 550;

// --- Player sprite ---
let character; // the 2-pose PNG
let frames = []; // each pose cut out of the sheet
const NUM_FRAMES = 2; // poses side by side in character.png
let frameIndex = 0; // which pose is showing
let distSinceSwap = 0; // pixels walked since last pose change
const STRIDE = 22; // pixels walked before switching pose
let spriteH = 40; // how tall the player draws on screen
let spriteW; // worked out from the image's proportions
let moving = false;

// --- Page animations ---
let openingFrames, turn1to2, turn2to3, turn3to4, turn4toBack; // the sequences
let animFrames = []; // the sequence playing right now
let animIndex = 0; // which frame of it is showing
let animNext = ""; // room to go to when it ends
let lastSwap = 0;
const ANIM_FPS = 4; // flips per second

// --- Book edges (where Humphry can walk) ---
let bookLeft = 75;
let bookRight = 1125;
let bookTop = 60;
let bookBottom = 735;

// --- Hot air balloons ---
let balloons = [
  { room: "firstRoom", x: 379, y: 65, found: false },
  { room: "firstRoom", x: 950, y: 325, found: false },
  { room: "secondRoom", x: 297, y: 638, found: false },
  { room: "secondRoom", x: 900, y: 225, found: false },
  { room: "thirdRoom", x: 385, y: 371, found: false },
  { room: "thirdRoom", x: 508, y: 236, found: false },
   { room: "fourthRoom", x: 928, y: 575, found: false },
  { room: "fourthRoom", x: 235, y: 600, found: false },
];

let foundCount = 0;
const BALLOON_H = 40; // balloon size on screen
const TRAY_X = 110; // where the first found balloon lands
const TRAY_Y = 830;
const TRAY_GAP = 28; // space between found balloons

// --- Stars ---
let stars = [
  { room: "firstRoom", x: 349, y: 524, found: false },
  { room: "firstRoom", x: 912, y: 521, found: false },
  { room: "secondRoom", x: 373, y: 108, found: false },
  { room: "secondRoom", x: 750, y: 430, found: false },
  { room: "thirdRoom", x: 582, y: 360, found: false },
  { room: "thirdRoom", x: 939, y: 537, found: false },
  { room: "fourthRoom", x: 496, y: 160, found: false },
  { room: "fourthRoom", x: 1040, y: 360, found: false },
];

let starsfoundCount = 0;
const STARS_H = 20; // balloon size on screen
const STARS_TRAY_X = 345; // where the first found star lands
const STARS_TRAY_Y = 830;
const STARS_TRAY_GAP = 22; // space between found stars

// --- Hotspots (proximity animations) ---
let hotspots = [];
const HOTSPOT_FPS = 8;

// -------------------------------- FUNCTION SETUP --------------------------------------------------//

async function setup() {
  createCanvas(1200, 900);
  pixelDensity(2);
  ellipseMode(RADIUS);
  textAlign(CENTER);
  textSize(16);
  imageMode(CENTER);
  rectMode(CENTER);

  // Load all images
  [
    cover,
    character,
    coverOpen1,
    coverOpen2,
    coverOpen3,
    coverOpen4,
    coverOpen5,
    coverOpen6,
    page1,
    page1turn,
    page2,
    page2turn,
    page3,
    page3turn,
    page4,
    back,
    backTurn,
    balloon,
    star,
    page1anim1,
    page1anim2,
    page1anim3,
    page2anim1,
    page2anim2,
    page2anim21,
    page2anim22,
    page3anim1,
    page3anim2,
    page4anim11,
    page4anim12,
    page4anim21,
    page4anim22
  ] = await Promise.all([
    loadImage("images/closed_book.jpg"),
    loadImage("images/character.png"),
    loadImage("images/cover_opening_1.jpg"),
    loadImage("images/cover_opening_2.jpg"),
    loadImage("images/cover_opening_3.jpg"),
    loadImage("images/cover_opening_4.jpg"),
    loadImage("images/cover_page-turn_1.jpg"),
    loadImage("images/cover_page-turn_2.jpg"),
    loadImage("images/page_1.jpg"),
    loadImage("images/page_1_turn_1.jpg"),
    loadImage("images/page_2.jpg"),
    loadImage("images/page_2_turn_1.jpg"),
    loadImage("images/page_3.jpg"),
    loadImage("images/page_3_turn_1.jpg"),
    loadImage("images/page_4.jpg"),
    loadImage("images/cover_back.jpg"),
    loadImage("images/cover_back_turn.jpg"),
    loadImage("images/hot-air-balloon.png"),
    loadImage("images/gold-star.png"),
    loadImage("images/page_1_animate1_1.jpg"),
    loadImage("images/page_1_animate1_2.jpg"),
    loadImage("images/page_1_animate1_3.jpg"),
    loadImage("images/page_2_animate_1.jpg"),
    loadImage("images/page_2_animate_2.jpg"),
    loadImage("images/page_2_animate2_1.jpg"),
    loadImage("images/page_2_animate2_2.jpg"),
    loadImage("images/page_3_animate_1.jpg"),
    loadImage("images/page_3_animate_2.jpg"),
    loadImage("images/page_4_animate1_1.jpg"),
    loadImage("images/page_4_animate1_2.jpg"),
    loadImage("images/page_4_animate2_1.jpg"),
    loadImage("images/page_4_animate2_2.jpg"),
  ]);

  // Flipping animations
  openingFrames = [
    cover,
    coverOpen1,
    coverOpen2,
    coverOpen3,
    coverOpen4,
    coverOpen5,
    coverOpen6,
    page1,
  ];
  turn1to2 = [page1, page1turn, page2];
  turn2to3 = [page2, page2turn, page3];
  turn3to4 = [page3, page3turn, page4];
  turn4toBack = [page4, backTurn, back]

  //music & sounds
  bgMusic = new Audio("sounds/cinematic-violin.wav");
  bgMusic.loop = true;
  bgMusic.volume = 0.05; // quieter than the effects
  pageTurnSound = new Audio("sounds/flipping-page-forward.mp3");
  tigerSound = new Audio("sounds/obsound-reewrffft.wav");
  starSound = new Audio("sounds/twinkle.mp3");
  starSound.volume = 0.25;
  balloonSound = new Audio("sounds/woosh_medium_03.wav");
  balloonSound.volume = 0.25;
  arrowSound = new Audio("sounds/arrow.mp3");
  tailSound = new Audio("sounds/double-swish.mp3");
  trumpetSound = new Audio("sounds/mastodon-trumpet.wav");
  windSound = new Audio("sounds/wind.m4a");
  hissSound = new Audio("sounds/hissing_snake.wav");

  //hotspots
  hotspots = [
    {
      room: "firstRoom",
      x: 351,
      y: 515, // arrows
      range: radius, // how close Humphry has to get
      sound: arrowSound,
      frames: [page1, page1anim1, page1anim2,page1anim3,page1],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },{
      room: "secondRoom",
      x: 635,
      y: 555, // the tiger's paws
      range: radius, // how close Humphry has to get
      sound: tigerSound,
      frames: [page2, page2anim1, page2anim2, page2anim1, page2],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },{
      room: "secondRoom",
      x: 295,
      y: 627, // the tiger's tail
      range: radius, // how close Humphry has to get
      sound: tailSound,
      frames: [page2, page2anim21, page2anim22, page2anim21, page2],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },
    {
      room: "thirdRoom",
      x: 417,
      y: 392, // medusa
      range: 50, // how close Humphry has to get
      sound: hissSound,
      frames: [page3, page3anim1, page3anim2, page3anim1, page3],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },
    {
      room: "fourthRoom",
      x: 500,
      y: 225, // by the flying baby
      range: 80, // how close Humphry has to get
      sound: windSound,
      frames: [page4, page4anim11, page4anim12, page4anim11, page4],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },
    {
      room: "fourthRoom",
      x: 925,
      y: 200, // next to the trumpet
      range: 80, // how close Humphry has to get
      sound: trumpetSound,
      frames: [page4, page4anim21, page4anim22, page4anim21, page4],
      playing: false,
      index: 0,
      lastSwap: 0,
      wasNear: false,
    },
  ];

  ///Moving character between animations
  const fw = character.width / NUM_FRAMES;
  for (let i = 0; i < NUM_FRAMES; i++) {
    frames.push(character.get(i * fw, 0, fw, character.height));
  }
  spriteW = spriteH * (fw / character.height);
}

// -------------------------------- DRAW FUNCTION --------------------------------------------------//

function draw() {
  textFont("garamond-premier-pro");

  // Draw all rooms
  fill(105,100,87);
  if (current === "start") {
    drawStartingRoom();
  } else if (current === "firstRoom") {
    drawFirstRoom();
  } else if (current === "secondRoom") {
    drawSecondRoom();
  } else if (current === "thirdRoom") {
    drawThirdRoom();
  } else if (current === "fourthRoom") {
    drawFourthRoom();
  }else if (current === "finalRoom") {
    drawFinalRoom();
  } else if (current === "animating") {
    drawAnimation();
  }

  //draw all hotspots
  drawHotspots();
  drawBalloons();
  drawStars();
  if (current !== "start") {
    drawTray();
    drawTray2();
  }

  // No player on the covers or mid-page-turn
  if (
    current === "start" ||
    current === "animating" ||
    current === "finalRoom"
  ) {
    drawDebug();
    return;
  }

  // Move player
  moving = false;
  if (keyIsDown(LEFT_ARROW)) {
    x -= 5;
    dir = "LEFT";
    moving = true;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x += 5;
    dir = "RIGHT";
    moving = true;
  }
  if (keyIsDown(UP_ARROW) && y > bookTop) {
    y -= 5;
    moving = true;
  }
  if (keyIsDown(DOWN_ARROW) && y < bookBottom) {
    y += 5;
    moving = true;
  }

  checkBalloons();
  checkStars();
  updateHotspots();

  // Room transitions

  // Reached the LEFT edge of the book
  if (x < bookLeft) {
    if (current === "firstRoom") {
      playAnimation([...openingFrames].reverse(), "start", pageTurnSound);
    } else if (current === "secondRoom") {
      playAnimation([...turn1to2].reverse(), "firstRoom", pageTurnSound);
      x = bookRight - 10;
    } else if (current === "thirdRoom") {
      playAnimation([...turn2to3].reverse(), "secondRoom", pageTurnSound);
      x = bookRight - 10;
    } else if (current === "fourthRoom") {
      playAnimation([...turn3to4].reverse(), "thirdRoom", pageTurnSound);
      x = bookRight - 10;
    } else if (current === "finalRoom") {
      playAnimation([...turn4toBack].reverse(), "fourthRoom", pageTurnSound);
    }
  }

  // Reached the RIGHT edge of the book
  if (x > bookRight) {
    if (current === "firstRoom") {
      playAnimation(turn1to2, "secondRoom", pageTurnSound);
      x = bookLeft + 10;
    } else if (current === "secondRoom") {
      playAnimation(turn2to3, "thirdRoom", pageTurnSound);
      x = bookLeft + 10;
    } else if (current === "thirdRoom") {
      playAnimation(turn3to4, "fourthRoom", pageTurnSound);
      x = bookLeft + 10;
    } else if (current === "fourthRoom") {
      playAnimation(turn4toBack, "finalRoom", pageTurnSound);
    }
  }

  //drawplayer
  drawPlayer();

  // draw debug
  drawDebug();
}

// -------------------------------- HOTSPOT FUNCTIONS --------------------------------------------------//

// Start a hotspot's animation when Humphry steps into range
function updateHotspots() {
  for (let h of hotspots) {
    if (h.room !== current) continue; // skip other pages
    const near = dist(x, y, h.x, h.y) < h.range;
    if (near && !h.wasNear && !h.playing) {
      h.playing = true;
      h.index = 0;
      h.lastSwap = millis();
      playSound(h.sound);
    }
    h.wasNear = near;
  }
}

// Draw any hotspot animation that's playing
function drawHotspots() {
  for (let h of hotspots) {
    if (h.room !== current || !h.playing) continue;
    image(h.frames[h.index], pageX, pageY, pageWidth, pageHeight);
    if (millis() - h.lastSwap > 1000 / HOTSPOT_FPS) {
      h.index++;
      h.lastSwap = millis();
      if (h.index >= h.frames.length) h.playing = false;
    }
  }
}

// -------------------------------- COLLECTIBLES --------------------------------------------------//

// Draw unfound balloons that belong to this page
function drawBalloons() {
  const w = BALLOON_H * (balloon.width / balloon.height);
  for (let b of balloons) {
    if (!b.found && b.room === current) {
      image(balloon, b.x, b.y, w, BALLOON_H);
    }
  }
}

// Draw unfound stars that belong to this page
function drawStars() {
  const w = STARS_H * (star.width / star.height);
  for (let s of stars) {
    if (!s.found && s.room === current) {
      image(star, s.x, s.y, w, STARS_H);
    }
  }
}

// Is Humphry touching an unfound balloon on this page
function checkBalloons() {
  for (let b of balloons) {
    if (!b.found && b.room === current && dist(x, y, b.x, b.y) < 40) {
      b.found = true;
      b.slot = foundCount; // its spot in the tray, left to right
      foundCount++;
      playSound(balloonSound);
      b.fx = b.x; // start flying from where it was
      b.fy = b.y;
    }
  }
}

// Is Humphry touching an unfound star on this page?
function checkStars() {
  for (let s of stars) {
    if (!s.found && s.room === current && dist(x, y, s.x, s.y) < 30) {
      s.found = true;
      s.slot = starsfoundCount;
      starsfoundCount++;
      playSound(starSound);
      s.fx = s.x;
      s.fy = s.y;
    }
  }
}

// Found balloons glide down into the tray
function drawTray() {
  const w = BALLOON_H * (balloon.width / balloon.height);
  for (let b of balloons) {
    if (b.found) {
      const targetX = TRAY_X + b.slot * TRAY_GAP;
      b.fx = lerp(b.fx, targetX, 0.08);
      b.fy = lerp(b.fy, TRAY_Y, 0.08);
      image(balloon, b.fx, b.fy, w * 0.75, BALLOON_H * 0.75);
    }
  }
}

// Found balloons glide down into the tray
function drawTray2() {
  const w = STARS_H * (star.width / star.height);
  for (let s of stars) {
    if (s.found) {
      const targetX = STARS_TRAY_X + s.slot * STARS_TRAY_GAP;
      s.fx = lerp(s.fx, targetX, 0.08);
      s.fy = lerp(s.fy, STARS_TRAY_Y, 0.08);
      image(star, s.fx, s.fy, w * 0.75, STARS_H * 0.75);
    }
  }
}

// -------------------------------- ANIMATIONS --------------------------------------------------//

function playSound(snd) {
  if (!snd) return;    // no sound attached: stay silent
  snd.currentTime = 0; // restart if already playing
  snd.play();
}

function playAnimation(frameList, nextRoom, snd) {
  animFrames = frameList;
  animIndex = 0;
  animNext = nextRoom;
  lastSwap = millis();
  current = "animating";
  playSound(snd);
}

function drawAnimation() {
  image(animFrames[animIndex], pageX, pageY, pageWidth, pageHeight);

  if (millis() - lastSwap > 1000 / ANIM_FPS) {
    animIndex++;
    lastSwap = millis();
    if (animIndex >= animFrames.length) {
      current = animNext; // done: land in the next room
    }
  }
}



// -------------------------------- DRAW PLAYER --------------------------------------------------//

function drawPlayer() {
  if (moving) {
    distSinceSwap += 5;
    if (distSinceSwap >= STRIDE) {
      frameIndex = (frameIndex + 1) % NUM_FRAMES;
      distSinceSwap = 0;
    }
  } else {
    frameIndex = 0;
  }
  push();
  translate(x, y);
  if (dir === "LEFT") scale(-1, 1);
  image(frames[frameIndex], 0, 0, spriteW, spriteH);
  pop();
}

// -------------------------------- MOUSE & KEY --------------------------------------------------//

function isOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}

function mousePressed() {
  if (showDebug) console.log("x: " + round(mouseX) + ", y: " + round(mouseY)); //copy coordinates of mouse click
  if (current === "start") {
    if (isOver(buttonStartX, buttonStartY, 300, 100)) {
      x = bookLeft + 10;
      y = 300;
      bgMusic.play();
      playAnimation(openingFrames, "firstRoom", pageTurnSound);
    }
  }
  if (current === "finalRoom") {
    if (isOver(linkX, linkY, 160, 30)) {
      window.open(SOURCES_URL, "_blank"); // opens in a new tab
    }
  }
}

function keyPressed() {
  //reset game
  if (key === "r" || key === "R") {
    resetGame();
  }

  //toggle debug coordinates
  if (key === "d" || key === "D") showDebug = !showDebug;
}

// -------------------------------- DRAW ROOMS --------------------------------------------------//

function drawStartingRoom() {
  image(cover, pageX, pageY, pageWidth, pageHeight);
  fill(105,100,87);
  textStyle(BOLD);
  text("Welcome to", buttonStartX, 250);
  push();
  textSize(48);
  text("Humphry's \nScavenger Hunt", buttonStartX, 300);
  pop();
  push();
  noFill(); //button
  //noStroke();
  stroke(105,100,87);
  rect(buttonStartX, buttonStartY-5, buttonW, buttonH);
  pop();
  text("Click to Start", buttonStartX, buttonStartY);
}

function drawFirstRoom() {
  image(page1, pageX, pageY, pageWidth, pageHeight);
  fill(105,100,87);
  textStyle(ITALIC);
  textSize(16);
  text(
    "Use Arrow Keys To Move  |  Exit Right →",
    pageTextX,
    pageTextY
  );
  
}

function drawSecondRoom() {
  image(page2, pageX, pageY, pageWidth, pageHeight);
  text("Stargazing?  |  Exit Right →", pageTextX, pageTextY);
  
}

function drawThirdRoom() {
  image(page3, pageX, pageY, pageWidth, pageHeight);
  text("Beware Medusa!  |  Exit Right →", pageTextX, pageTextY);
  
}

function drawFourthRoom() {
  image(page4, pageX, pageY, pageWidth, pageHeight);
  text("Feel the wind? Hear the trumpets?  |  Exit Right to Finish →", pageTextX, pageTextY);
  
}

function drawFinalRoom() {
  image(back, pageX, pageY, pageWidth, pageHeight);
  textSize(48);
  textStyle(BOLD);
  text("The End", (width / 4) * 3, 300);
  textSize(24);
  text("You found "+(foundCount+starsfoundCount)+" of " + (balloons.length+stars.length)+" Collectibles", (width / 4) * 3, 350)
  textSize(24);
  if ((foundCount === balloons.length)&&(starsfoundCount === stars.length)){
    text("Great Work!", (width/4) *3, 400);
  } else {
    text("Better luck next time!", (width/4) *3, 400);
  }
  push();
  textSize(14);
  text("Art Sources ↗ ", linkX, linkY);
  pop();
  textStyle(ITALIC);
  textSize(16);
  text("Type R to Restart", pageTextX, pageTextY);
}

// -------------------------------- RESET GAME --------------------------------------------------//
function resetGame() {
  x = bookLeft + 10;
  y = 300;
  dir = "RIGHT";
  current = "start";

  //reset balloons
  for (let b of balloons) {
    b.found = false;
  }
  foundCount = 0;

  ///reset stars
  for (let s of stars) {
    s.found = false;
  }
  starsfoundCount = 0;

  ///reset hotspots
  for (let h of hotspots) {
    h.playing = false;
    h.wasNear = false;
  }

  //pause music
  bgMusic.pause();
  bgMusic.currentTime = 0;
}

// -------------------------------- DEBUGGING --------------------------------------------------//

// Crosshair + coordinates at the mouse, for placing things
function drawDebug() {
  if (!showDebug) return;
  push();
  stroke(255, 0, 0, 150);
  line(mouseX, 0, mouseX, height);
  line(0, mouseY, width, mouseY);
  noStroke();
  rectMode(CORNER);
  fill(0, 180);
  rect(mouseX + 10, mouseY + 10, 120, 24, 4);
  fill(255);
  textFont("monospace");
  textSize(14);
  textAlign(LEFT, CENTER);
  text(
    "x: " + round(mouseX) + "  y: " + round(mouseY),
    mouseX + 16,
    mouseY + 22
  );
  pop();
}
