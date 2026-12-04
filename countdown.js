// =====================================================
//  COUNTDOWN SETTINGS - change these when you want a different film.
//
//  releaseDate : YYYY-MM-DDTHH:MM:SS+05:30  (+05:30 = Indian time)
//  poster      : background image, put it in the images folder
// =====================================================

const countdownSettings = {
  title: "Avengers: Doomsday",
  label: "In theaters",
  releaseDate: "2026-12-17T00:00:00+05:30",
  finishedText: "Now in theaters!"
};

// ---------- You don't need to change anything below ----------

(function () {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const timerBox = document.getElementById("cd-timer");
  const doneBox = document.getElementById("cd-done");
  const titleEl = document.getElementById("cd-title");
  const labelEl = document.getElementById("cd-label");

  if (!daysEl) return; // hero section not on the page

  titleEl.textContent = countdownSettings.title;
  labelEl.textContent = countdownSettings.label;
  doneBox.textContent = countdownSettings.finishedText;

  const target = new Date(countdownSettings.releaseDate).getTime();
  let timer;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const diff = target - Date.now();

    if (isNaN(target) || diff <= 0) {
      timerBox.hidden = true;
      labelEl.hidden = true;
      doneBox.hidden = false;
      clearInterval(timer);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    daysEl.textContent = Math.floor(totalSeconds / 86400);
    hoursEl.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    minutesEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    secondsEl.textContent = pad(totalSeconds % 60);
  }

  tick();
  timer = setInterval(tick, 1000);
})();
