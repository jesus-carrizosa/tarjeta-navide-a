const cardWrap = document.getElementById("cardWrap");
const openButton = document.getElementById("openCard");
const closeButton = document.getElementById("closeCard");
const inside = document.getElementById("cardInside");
const hint = document.getElementById("hint");

function setCard(open) {
  cardWrap.classList.toggle("open", open);
  openButton.setAttribute("aria-expanded", String(open));
  inside.setAttribute("aria-hidden", String(!open));
  hint.style.opacity = open ? "0" : "1";
  if (open) closeButton.focus();
  else openButton.focus();
}

openButton.addEventListener("click", () => setCard(true));
closeButton.addEventListener("click", () => setCard(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cardWrap.classList.contains("open")) setCard(false);
});

const canvas = document.getElementById("snow");
const context = canvas.getContext("2d");
let flakes = [];

function resizeSnow() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(110, Math.floor(window.innerWidth / 10));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.2 + .4,
    speed: Math.random() * .55 + .25,
    drift: Math.random() * .45 - .225
  }));
}

function drawSnow() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  context.fillStyle = "rgba(255, 255, 255, .72)";
  for (const flake of flakes) {
    context.beginPath();
    context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    context.fill();
    flake.y += flake.speed;
    flake.x += flake.drift;
    if (flake.y > window.innerHeight + 5) {
      flake.y = -5;
      flake.x = Math.random() * window.innerWidth;
    }
    if (flake.x > window.innerWidth + 5) flake.x = -5;
    if (flake.x < -5) flake.x = window.innerWidth + 5;
  }
  requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", resizeSnow);
resizeSnow();
drawSnow();
