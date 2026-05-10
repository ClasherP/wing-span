// JavaScript to create a canvas with two poles, a wire, and birds sitting on it

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
canvas.width = canvas.offsetWidth;
canvas.height = 280;

const W = canvas.width;
const H = canvas.height;
const WIRE_Y = 180;
const WIRE_X1 = 60;
const WIRE_X2 = W - 60;
const SLOT_COUNT = 12;

const sittingSprites = [];
const flyingSprites = [];
window.totalbirdtypes = 1;



// Load all 11 sitting bird sprites
for (let i = 1; i <= 9; i++) {
  const img = new Image();
  img.src = `assets/birdsit1/bird${i}.png`;
  sittingSprites.push(img);
}

// Load all 11 flying bird sprites (from birdfly folder)
for (let i = 1; i <= 9; i++) {
  const img = new Image();
  img.src = `assets/birdfly2/bird${i}_fly.png`;
  flyingSprites.push(img);
}

const birds = [];

function slotX(i) {
  return WIRE_X1 + (i + 1) * ((WIRE_X2 - WIRE_X1) / (SLOT_COUNT + 1));
}

  // Play chirp sound
function playChirp() {
  const chirpSound = document.getElementById('chirp-audio');
  console.log('Attempting to play chirp...', chirpSound);
  
  if (chirpSound) {
    console.log('Audio element found, currentTime:', chirpSound.currentTime);
    console.log('Audio volume:', chirpSound.volume);
    chirpSound.currentTime = 0;
    chirpSound.volume = 1.0;
    
    const playPromise = chirpSound.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        console.log('✅ Chirp played successfully!');
      }).catch(error => {
        console.log('❌ Chirp play failed:', error);
        console.log('Error name:', error.name);
        console.log('Error message:', error.message);
      });
    }
  } else {
    console.log('❌ Audio element not found! Check ID "chirp-audio"');
  }
}

function addBird() {
  console.log("these are the total bird types")
  console.log(window.totalbirdtypes)
  console.log(sittingSprites)
  console.log("--------")
  if (birds.length >= SLOT_COUNT) return;
  
  slot = birds.length % SLOT_COUNT;
  birdType = Math.floor(Math.random() * window.totalbirdtypes);
    console.log("this is the bird type") // Random bird
  console.log(birdType) // Random bird
  console.log("this is the bird type") // Random bird

  const targetX = slotX(slot);
  
  birds.push({
    x: WIRE_X1 - 80,
    y: WIRE_Y - 80,
    targetX: targetX,
    targetY: WIRE_Y - 20,
    type: birdType,
    phase: 'flying',
    progress: 0,
    flySpeed: 0.025 + Math.random() * 0.015,
    velocityX: 0,
    velocityY: 0,
    rotation: 0
  });
  playChirp();
  drawScene();
}

function scareAll() {
  birds.forEach(bird => {
    if (bird.phase === 'sitting') {
      bird.phase = 'scared';
      // Random direction - 70% go right, 30% go left
      const direction = Math.random() > 0.3 ? 1 : -1;
      bird.velocityX = (3 + Math.random() * 3) * direction;
      bird.velocityY = -5 - Math.random() * 4;
    }
  });
}

function removeAllBirds() {
  birds.length = 0;
  drawScene();
}

function drawScene() {
  ctx.clearRect(0, 0, W, H);

  // Draw sky
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(0, 0, W, H);

  // Draw poles
  ctx.fillStyle = '#555';
  [[WIRE_X1 - 10, WIRE_Y - 30], [WIRE_X2 + 10, WIRE_Y - 30]].forEach(([px, py]) => {
    ctx.fillRect(px - 4, py, 8, WIRE_Y - py + 8);
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw wire
  ctx.beginPath();
  ctx.moveTo(WIRE_X1 - 10, WIRE_Y);
  ctx.lineTo(WIRE_X2 + 10, WIRE_Y);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Draw birds
  birds.forEach(bird => {
    const sprite = (bird.phase === 'flying' || bird.phase === 'scared') 
      ? flyingSprites[bird.type] 
      : sittingSprites[bird.type];
    
    if (sprite && sprite.complete) {
      ctx.drawImage(sprite, bird.x - 30, bird.y - 30, 70, 70);
    }
  });
}

function updateBirds() {
  let changed = false;
  
  for (let i = birds.length - 1; i >= 0; i--) {
    const bird = birds[i];
    
    if (bird.phase === 'flying') {
      bird.progress += bird.flySpeed;
      
      
      if (bird.progress >= 1) {
        bird.phase = 'sitting';
        bird.x = bird.targetX;
        bird.y = bird.targetY;
        changed = true;
      } else {
        const t = bird.progress;
        const easeOut = 1 - Math.pow(1 - t, 1.5);
        bird.x = (WIRE_X1 - 80) + (bird.targetX - (WIRE_X1 - 80)) * easeOut;
        const arcHeight = 25;
        const bounce = Math.sin(t * Math.PI) * arcHeight * (1 - t);
        bird.y = (WIRE_Y - 80) + (bird.targetY - (WIRE_Y - 80)) * easeOut + bounce;
        changed = true;
      }
    } 
    else if (bird.phase === 'scared') {
      bird.x += bird.velocityX;
      bird.y += bird.velocityY;
      bird.velocityY += 0.12;
      
      if (bird.y < -80 || bird.y > H + 80 || bird.x < -100 || bird.x > W + 100) {
        birds.splice(i, 1);
        changed = true;
      } else {
        changed = true;
      }
    }
    

  }
  
  if (changed) {
    drawScene();
  }
}

function resetScene() {
  birds.length = 0;
  drawScene();
}

function animationLoop() {
  updateBirds();
  requestAnimationFrame(animationLoop);
}

// Expose only what the timer needs
window.addBird = addBird;
window.scareAll = scareAll;
window.removeAllBirds = removeAllBirds;

// Start everything
animationLoop();
drawScene();

document.addEventListener("keydown", (event) => {
  console.log(event.code)
  if (event.code === "KeyW") {
    addBird();
  }else if (event.code === "KeyS"){
    scareAll()
  }
});