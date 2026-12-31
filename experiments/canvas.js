const canvas = document.querySelector("#frameCanvas");
const ctx = canvas?.getContext("2d");
const status = document.querySelector("#canvasStatus");
const reset = document.querySelector("#reset");

if (!canvas || !ctx || !status || !reset) {
  throw new Error("Canvas elements are missing.");
}

const position = { x: 450, y: 280 };
let dragging = false;
let activePointer = null;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#e8e1d7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#6b4226";
  ctx.fillRect(170, 35, 560, 490);

  ctx.fillStyle = "#8b603e";
  ctx.fillRect(188, 53, 524, 454);

  ctx.fillStyle = "#f6f3ee";
  ctx.fillRect(220, 85, 460, 390);

  ctx.save();
  ctx.beginPath();
  ctx.rect(270, 125, 360, 310);
  ctx.clip();

  ctx.fillStyle = "#a9c0c8";
  ctx.fillRect(270, 125, 360, 310);

  ctx.fillStyle = "#668879";
  ctx.beginPath();
  ctx.moveTo(position.x - 170, position.y + 145);
  ctx.lineTo(position.x - 45, position.y - 35);
  ctx.lineTo(position.x + 30, position.y + 65);
  ctx.lineTo(position.x + 105, position.y - 70);
  ctx.lineTo(position.x + 180, position.y + 145);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#e6d49b";
  ctx.beginPath();
  ctx.arc(position.x + 85, position.y - 95, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.strokeRect(270, 125, 360, 310);
}

function pointerPosition(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}

canvas.style.touchAction = "none";
canvas.style.cursor = "grab";

canvas.addEventListener("pointerdown", event => {
  const point = pointerPosition(event);

  if (
    point.x < 270 || point.x > 630 ||
    point.y < 125 || point.y > 435
  ) return;

  dragging = true;
  activePointer = event.pointerId;
  canvas.setPointerCapture(event.pointerId);
  canvas.style.cursor = "grabbing";

  status.textContent = "Move the picture area to choose its position.";
});

canvas.addEventListener("pointermove", event => {
  if (!dragging || event.pointerId !== activePointer) return;

  const point = pointerPosition(event);

  position.x = Math.max(320, Math.min(580, point.x));
  position.y = Math.max(205, Math.min(355, point.y));

  draw();

  status.textContent =
    `Picture position: ${Math.round(position.x)}, ${Math.round(position.y)}.`;
});

function stopDragging() {
  dragging = false;
  activePointer = null;
  canvas.style.cursor = "grab";
}

canvas.addEventListener("pointerup", stopDragging);
canvas.addEventListener("pointercancel", stopDragging);
canvas.addEventListener("lostpointercapture", stopDragging);

reset.addEventListener("click", () => {
  position.x = 450;
  position.y = 280;
  draw();
  status.textContent = "Picture position: centered.";
});

draw();
