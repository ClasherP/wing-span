function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
/* ── TIMER ── */
let secs = 25*60, running = false, iv = null;
const timerLabel = document.getElementById('timer-label');
const timerState = document.getElementById('timer-state');
const btnSP = document.getElementById('btn-start-pause');

const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

btnSP.addEventListener('click', () => {
    running = !running;
    timerState.textContent = running ? 'tap to pause' : 'tap to start';
    btnSP.classList.toggle('running', running);
    if (running) {
    BIRD_LOGIC.snapshotTasks();
    BIRD_LOGIC.onTimerStart();
    iv = setInterval(() => {
        console.log("timer_tick")
        BIRD_LOGIC.tickTimer();
        if (secs > 0) { 
          secs--; 
          timerLabel.textContent = fmt(secs); 
        }
        else { 
          clearInterval(iv); 
          running = false; 
          secs = 25*60; 
          timerLabel.textContent = fmt(secs); 
          timerState.textContent = 'tap to start'; 
          btnSP.classList.remove('running'); 
        }
    }, 1000);
    } else {
      clearInterval(iv);
      BIRD_LOGIC.onTimerPause();
    console.log("timer paused")}
});

document.getElementById('btn-reset').addEventListener('click', () => {
    clearInterval(iv); 
    running = false; 
    secs = 25*60;
    timerLabel.textContent = fmt(secs);
    timerState.textContent = 'tap to start';
    btnSP.classList.remove('running');
    console.log("reset button pressed")
    BIRD_LOGIC.reset();
});

/* ── TASKS ── */
const taskInput = document.getElementById('task-input');
const taskList  = document.getElementById('task-list');
const taskBadge = document.getElementById('task-count-badge');

function updateBadge() {
    const n = taskList.children.length;
    taskBadge.textContent = n === 1 ? '1 task' : `${n} tasks`;
}

function addTask(text) {
  if (!text.trim()) return;
  const li = document.createElement('li');
  li.className = 'task-item';
  li.innerHTML = `
    <div class="task-checkbox"></div>
    <span class="task-text">${text.trim()}</span>
    <input class="task-color-picker" type="color" value="#7eb89a" />
    <button class="task-remove">×</button>`;

  // apply colour to the task border/accent
  const colorPicker = li.querySelector('.task-color-picker');
  colorPicker.addEventListener('input', () => {
    li.style.background = hexToRgba(colorPicker.value,0.4);
    li.style.boxShadow = `0 0 8px ${colorPicker.value}33`;
  });

  // double click the task to open colour picker
  li.addEventListener('dblclick', () => colorPicker.click());

  li.querySelector('.task-checkbox').onclick = function() {
    const done = li.classList.toggle('done');
    console.log("task_checked")
    BIRD_LOGIC.recalcTaskScore();
    this.textContent = done ? '✓' : '';
  };
  li.querySelector('.task-remove').onclick = () => {
    console.log("task_removed")
    BIRD_LOGIC.recalcTaskScore();
    li.style.opacity = '0'; li.style.transform = 'translateX(6px)';
    setTimeout(() => { li.remove(); updateBadge(); }, 200);
  };

  taskList.appendChild(li);
  updateBadge();
}

document.getElementById('btn-add-task').onclick = () => { addTask(taskInput.value); taskInput.value = ''; taskInput.focus(); };
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') { addTask(taskInput.value); taskInput.value = ''; } });
addTask("Double Click Me!")
/* ── MUSIC SKIP ── */
const tracks = [
"lofi-tracks/library_coffee.mp3",
"lofi-tracks/last_bus_home.mp3",
"lofi-tracks/clashing_times.mp3",
"lofi-tracks/distant_thoughts.mp3",
"lofi-tracks/early_morning_run.mp3",
"lofi-tracks/eventfull_mind.mp3",
"lofi-tracks/glistening_sky.mp3",
"lofi-tracks/late_night_read.mp3",
"lofi-tracks/soulful_rest.mp3",
"lofi-tracks/up_and_going.mp3"
];

// strip folder and extension to use as display name
function trackName(path) {
  return path
    .split('/')
    .pop()
    .replace(/\.[^/.]+$/, '')   // remove .mp3
    .replace(/_/g, ' ');        // replace _ with space
}
const audio = new Audio();
audio.volume = 0.8;
let currentTrack = 0;
let pickerOpen = false;

const trackNameEl = document.getElementById('track-name');
const progressSlider = document.getElementById('progress-slider');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const trackPicker = document.getElementById('track-picker');
const trackListPicker = document.getElementById('track-list-picker');

// build picker list
tracks.forEach((t, i) => {
  const li = document.createElement('li');
  li.textContent = trackName(t);
  li.addEventListener('click', () => {
    loadTrack(i);
    audio.play();
    togglePicker(false);
  });
  trackListPicker.appendChild(li);
});

function loadTrack(index) {
  currentTrack = index;
  audio.src = tracks[index];
  trackNameEl.textContent = trackName(tracks[index]);
  // highlight active in picker
  trackListPicker.querySelectorAll('li').forEach((li, i) => {
    li.classList.toggle('active', i === index);
  });
}

function togglePicker(force) {
  pickerOpen = force !== undefined ? force : !pickerOpen;
  trackPicker.classList.toggle('hidden', !pickerOpen);
}

// click track name to open picker
trackNameEl.addEventListener('click', () => togglePicker());

// close picker clicking outside
document.addEventListener('click', e => {
  if (!document.getElementById('music-player').contains(e.target)) {
    togglePicker(false);
  }
});

// prev / next
document.getElementById('btn-prev').addEventListener('click', () => {
  loadTrack((currentTrack - 1 + tracks.length) % tracks.length);
  audio.play();
});
document.getElementById('btn-next').addEventListener('click', () => {
  loadTrack((currentTrack + 1) % tracks.length);
  audio.play();
});

// auto advance
audio.addEventListener('ended', () => {
  loadTrack((currentTrack + 1) % tracks.length);
  audio.play();
});

// progress bar
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressSlider.value = pct;
  timeCurrent.textContent = fmt(Math.floor(audio.currentTime));
  timeTotal.textContent = fmt(Math.floor(audio.duration));
});

progressSlider.addEventListener('input', () => {
  audio.currentTime = (progressSlider.value / 100) * audio.duration;
});

const btnPlayPause = document.getElementById('btn-play-pause');

btnPlayPause.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    btnPlayPause.textContent = '⏸';
  } else {
    audio.pause();
    btnPlayPause.textContent = '▶';
  }
});

// keep button in sync when track ends and auto advances
audio.addEventListener('play', () => btnPlayPause.textContent = '⏸');
audio.addEventListener('pause', () => btnPlayPause.textContent = '▶');

// music volume slider
document.getElementById('music-volume-slider').addEventListener('input', function() {
  audio.volume = this.value / 100;
});

// remove the { once: true } click listener and replace with this
document.addEventListener('click', () => {
  if (!audio.src) loadTrack(0);
}, { once: true });
/* ── HAMBURGER ── */
document.getElementById('hamburger-btn').onclick = () => {
  document.getElementById('hamburger-menu').classList.toggle('open');
  document.getElementById('bird-menu').classList.remove('open');
};

/* timer presets */
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    clearInterval(iv);
    running = false;
    secs = parseInt(btn.dataset.mins) * 60;
    timerLabel.textContent = fmt(secs);
    timerState.textContent = 'tap to start';
    btnSP.classList.remove('running');
  });
});

document.getElementById('timer-length-input').addEventListener('change', e => {
  const mins = Math.max(1, Math.min(180, parseInt(e.target.value) || 25));
  e.target.value = mins;
  clearInterval(iv);
  running = false;
  secs = mins * 60;
  BIRD_LOGIC.setTimerLength(mins * 60);
  console.log("timer changed to")
  console.log(mins*60)
  timerLabel.textContent = fmt(secs);
  timerState.textContent = 'tap to start';
  btnSP.classList.remove('running');
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    running = !running;
    timerState.textContent = running ? 'tap to pause' : 'tap to start';
    btnSP.classList.toggle('running', running);
    clearInterval(iv);
    BIRD_LOGIC.onTimerPause();
    document.title = 'come back 🐦...';
    running = false
    console.log("tab switched so it paused lol")
  } else {
    document.title = 'Wing Span';
  }
});

const rainAudio = document.getElementById('rain-audio');
const rainSlider = document.getElementById('amb-rain');
const windAudio = document.getElementById('wind-audio');
const windSlider = document.getElementById('amb-wind');
const cityAudio = document.getElementById('city-audio');
const citySlider = document.getElementById('amb-city');

document.addEventListener('click', () => {
  rainAudio.play();
  windAudio.volume = 0;
  cityAudio.volume = 0;
  rainAudio.volume = 0;
  cityAudio.play();
  windAudio.play();
  rainAudio.play();


}, { once: true });

// start playing at half volume on load


// update volume when slider moves
rainSlider.addEventListener('input', () => {
  rainAudio.volume = rainSlider.value / 100;
});


// update volume when slider moves
windSlider.addEventListener('input', () => {
  windAudio.volume = windSlider.value / 100;
});
// update volume when slider moves
citySlider.addEventListener('input', () => {
  cityAudio.volume = citySlider.value / 100;
});

// Weather & Time
function updateTime() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('weather-label').querySelector('#current-time').textContent = time;
}

function getWeatherIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 2) return '⛅';
  if (code <= 3) return '☁️';
  if (code <= 51) return '🌦';
  if (code <= 67) return '🌧';
  if (code <= 77) return '🌨';
  if (code <= 82) return '🌧';
  if (code <= 99) return '⛈';
  return '🌡';
}

function updateTime() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const el = document.getElementById('current-time');
  if (el) el.textContent = time;
}

function getWeatherIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 2) return '⛅';
  if (code <= 3) return '☁️';
  if (code <= 51) return '🌦';
  if (code <= 67) return '🌧';
  if (code <= 77) return '🌨';
  if (code <= 82) return '🌧';
  if (code <= 99) return '⛈';
  return '🌡';
}

async function fetchWeather(latitude, longitude) {
  const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
  const geoData = await geoRes.json();
  const city = geoData.address.city || geoData.address.town || geoData.address.village || 'Reading';

  const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`);
  const weatherData = await weatherRes.json();
  const temp = Math.round(weatherData.current.temperature_2m);
  const icon = getWeatherIcon(weatherData.current.weather_code);

  document.getElementById('weather-label').innerHTML = `
    <span id="current-time"></span>
    <span>·</span>
    <span>${icon} ${temp}°C · ${city}</span>
  `;

  updateTime();
  setInterval(updateTime, 60000);
}

navigator.geolocation.getCurrentPosition(
  async (pos) => {
    await fetchWeather(pos.coords.latitude, pos.coords.longitude);
  },
  async () => {
    await fetchWeather(51.4543, -0.9781);
  }
);

//background logic
const backdrops = [
  'backdrops/elanco1.png',
  'backdrops/elanco2.png',
  'backdrops/elanco3.png',
  'backdrops/elanco4.png',
  'backdrops/elanco5.png',
];

let index = 0;

const a = document.getElementById('backdrop-a');
const b = document.getElementById('backdrop-b');

let showingA = true;

// initial image
a.style.backgroundImage = `url('${backdrops[0]}')`;

document.getElementById('btn-cycle-backdrop').addEventListener('click', () => {
  index = (index + 1) % backdrops.length;

  const next = backdrops[index];

  if (showingA) {
    b.style.backgroundImage = `url('${next}')`;
    b.style.opacity = 1;
    a.style.opacity = 0;
  } else {
    a.style.backgroundImage = `url('${next}')`;
    a.style.opacity = 1;
    b.style.opacity = 0;
  }

  showingA = !showingA;
});

const gameBtn = document.getElementById('game-btn');
const gameWidget = document.getElementById('game-widget');

gameBtn.addEventListener('click', () => {
  const isOpen = gameWidget.classList.toggle('open');
  gameBtn.textContent = isOpen ? '✕' : '🎮';
});