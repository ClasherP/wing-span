// ── BIRD LOGIC ──
// Score: 0-100
// 50pts from tasks, 50pts from timer
// Bird count = Math.round((score / 100) * 12)
last = 0
const BIRD_LOGIC = (() => {

  // ── STATE ──
  let nextBirdToUnlock = 2;
  let taskScore = 0;
  let timeScore = 0;
  let totalTimerSeconds = 0;
  let pausedSeconds = 0;
  let lastPauseStart = null;
  let isTimerRunning = false;

  let initialTaskCount = 0;
  let completedTaskCount = 0;

  let timerLengthSeconds = 25 * 60;

  // ── SCORE ──
  function getTotalScore() {
    return Math.min(100, Math.round(taskScore + timeScore));
  }

  function getBirdCount() {
    return Math.round((getTotalScore() / 100) * 12);
  }

  function onScoreUpdate() {
    const count = getBirdCount();
    if (last < count){
        console.log(last)
        console.log(count)
        addBird()
        last = count
    }
    console.log(`Score: ${getTotalScore()} | Birds: ${count}`);
    if (typeof window.onBirdCountUpdate === 'function') {
      window.onBirdCountUpdate(count);
    }
  }

  // ── TASK SCORE ──
  // Call this when the timer starts to snapshot task count
  function snapshotTasks() {
    const taskItems = document.querySelectorAll('.task-item');
    initialTaskCount = taskItems.length;
    completedTaskCount = document.querySelectorAll('.task-item.done').length;
    recalcTaskScore();
  }

  // Call this whenever a task is checked or removed
  function recalcTaskScore() {
    if (initialTaskCount === 0) {
      taskScore = 0;
    } else {
      const done = document.querySelectorAll('.task-item.done').length +
        (initialTaskCount - document.querySelectorAll('.task-item').length); // removed = done
      taskScore = Math.min(50, (done / initialTaskCount) * 50);
    }
    onScoreUpdate();
  }

  // ── TIME SCORE ──
  // Call every second while timer is running
  function tickTimer() {
    if (!isTimerRunning) return;
    totalTimerSeconds++;
    if (timerLengthSeconds > 0) {
      timeScore = Math.min(50, (totalTimerSeconds / timerLengthSeconds) * 50);
    }
    checkBirdUnlocks();
    checkPauseRatio();
    onScoreUpdate();
  }

  // ── PAUSE TRACKING ──
  function checkPauseRatio() {
    
    const totalElapsed = totalTimerSeconds + pausedSeconds;
    if (totalElapsed === 0) return;
    pauseRatio = pausedSeconds / totalElapsed;
    console.log(pauseRatio)
    if (pauseRatio > 0.3) {
      scareAll()
      pauseRatio = 0
      pausedSeconds = 0
    }
  }

  function onTimerStart() {
    isTimerRunning = true;
    if (lastPauseStart !== null) {
      pausedSeconds += Math.floor((Date.now() - lastPauseStart) / 1000);
      lastPauseStart = null;
    }
  }

  function onTimerPause() {
    isTimerRunning = false;
    lastPauseStart = Date.now();
  }

  // ── TAB VISIBILITY ──
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (isTimerRunning) onTimerPause();
    } else {
      if (!isTimerRunning) onTimerStart();
    }
  });

  // ── SET TIMER LENGTH (call when user changes it) ──
  function setTimerLength(seconds) {
    timerLengthSeconds = seconds;
    totalTimerSeconds = 0;
    timeScore = 0;
    onScoreUpdate();
  }

  // ── RESET ──
  function reset() {
    taskScore = 0;
    timeScore = 0;
    totalTimerSeconds = 0;
    pausedSeconds = 0;
    lastPauseStart = null;
    isTimerRunning = false;
    initialTaskCount = 0;
    completedTaskCount = 0;
    onScoreUpdate();
  }

  return {
    snapshotTasks,
    recalcTaskScore,
    tickTimer,
    onTimerStart,
    onTimerPause,
    setTimerLength,
    getTotalScore,
    getBirdCount,
    reset,
  };
// ── BIRD UNLOCKING ──


function checkBirdUnlocks() {
  if (nextBirdToUnlock > 9) return;
  const unlockInterval = timerLengthSeconds / 9;
  const shouldHaveUnlocked = Math.floor(totalTimerSeconds / unlockInterval) + 1;
  while (nextBirdToUnlock <= shouldHaveUnlocked && nextBirdToUnlock <= 9) {
    if (typeof unlockBird === 'function') unlockBird(nextBirdToUnlock);
    nextBirdToUnlock++;
    totalbirdtypes = nextBirdToUnlock - 1
  }
}
})();

