// ── BIRD COLLECTION ──
const TOTAL_BIRDS = 9;
const unlockedBirds = new Set([1]); // bird 1 unlocked by default

const birdGrid = document.getElementById('bird-grid');
const bird_names = ["Pigeon", "Sparrow", "Owl", "Black Bird","Humming Bird","Wood Pecker","Toucan","Macaw","Finch"]

// build grid
for (let i = 1; i <= TOTAL_BIRDS; i++) {
  const card = document.createElement('div');
  card.className = 'bird-card ' + (unlockedBirds.has(i) ? 'unlocked' : 'locked');
  card.id = `bird-card-${i}`;
  card.innerHTML = `
    <img src="assets/birdsit1/bird${i}.png" alt="Bird ${i}" />
    <div class="lock-icon">🔒</div>
    <div class="bird-label">${bird_names[i-1]}</div>
  `;
  birdGrid.appendChild(card);
}

// bird menu toggle
const birdBtn = document.getElementById('bird-btn');
const birdMenu = document.getElementById('bird-menu');
const hamburgerMenu = document.getElementById('hamburger-menu');

birdBtn.addEventListener('click', () => {
  birdMenu.classList.toggle('open');
  hamburgerMenu.classList.remove('open');
});

document.addEventListener('click', e => {
  if (!document.getElementById('top-left-wrap').contains(e.target)) {
    birdMenu.classList.remove('open');
  }
});

// ── UNLOCK FUNCTION — call this from anywhere ──
function unlockBird(number) {
  if (unlockedBirds.has(number)) return;
  unlockedBirds.add(number);

  const card = document.getElementById(`bird-card-${number}`);
  if (card) {
    card.classList.remove('locked');
    card.classList.add('unlocked');
  }
const notifAudio = document.getElementById("notif-audio");
  notifAudio.play();
  // show notification
  const notif = document.getElementById('unlock-notification');
  notif.textContent = `🐦 You unlocked Bird ${bird_names[number-1]}!`;
  notif.classList.add('show');
  setTimeout(() => notif.classList.remove('show'), 3000);
}
