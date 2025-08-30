let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

function updateDisplay(time) {
  const ms = Math.floor(time % 1000).toString().padStart(3, '0');
  const sec = Math.floor((time / 1000) % 60).toString().padStart(2, '0');
  const min = Math.floor((time / (1000 * 60)) % 60).toString().padStart(2, '0');
  const hr = Math.floor(time / (1000 * 60 * 60)).toString().padStart(2, '0');
  document.getElementById("display").textContent = `${hr}:${min}:${sec}.${ms}`;
}

function startStopwatch() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay(elapsedTime);
      updateAnalogHands(elapsedTime);
    }, 10);
    running = true;
  }
}

function pauseStopwatch() {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
}

function resetStopwatch() {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  updateDisplay(0);
  document.getElementById("laps").innerHTML = '';
  resetAnalogHands();
}

function lapTime() {
  if (running) {
    const lap = document.createElement("li");
    lap.textContent = document.getElementById("display").textContent;
    document.getElementById("laps").appendChild(lap);
  }
}

function updateAnalogHands(time) {
  const seconds = (time / 1000) % 60;
  const minutes = (time / (1000 * 60)) % 60;
  const hours = (time / (1000 * 60 * 60)) % 12;

  document.getElementById("second-hand").style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
  document.getElementById("minute-hand").style.transform = `translateX(-50%) rotate(${minutes * 6}deg)`;
  document.getElementById("hour-hand").style.transform = `translateX(-50%) rotate(${hours * 30}deg)`;
}

function resetAnalogHands() {
  document.getElementById("second-hand").style.transform = `translateX(-50%) rotate(0deg)`;
  document.getElementById("minute-hand").style.transform = `translateX(-50%) rotate(0deg)`;
  document.getElementById("hour-hand").style.transform = `translateX(-50%) rotate(0deg)`;
}
