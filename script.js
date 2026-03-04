const clock = document.getElementById("clock");
const startButton = document.getElementById("startButton");
const startMenu = document.getElementById("startMenu");

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

startButton.addEventListener("click", () => {
  startMenu.classList.toggle("hidden");
  startButton.setAttribute(
    "aria-expanded",
    String(!startMenu.classList.contains("hidden"))
  );
});

window.addEventListener("click", (event) => {
  if (
    !startMenu.contains(event.target) &&
    !startButton.contains(event.target) &&
    !startMenu.classList.contains("hidden")
  ) {
    startMenu.classList.add("hidden");
    startButton.setAttribute("aria-expanded", "false");
  }
});

updateClock();
setInterval(updateClock, 1000 * 30);
