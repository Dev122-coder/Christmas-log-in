const SPEED_MULTIPLIER = 2.0;

// create canvas
let snowCanvas = document.getElementById("snow-canvas");
if (!snowCanvas) {
  snowCanvas = document.createElement("canvas");
  snowCanvas.id = "snow-canvas";
  document.body.prepend(snowCanvas);
}

const ctx = snowCanvas.getContext("2d");

function resizeSnow() {
  snowCanvas.width = innerWidth;
  snowCanvas.height = innerHeight;
}
resizeSnow();
window.addEventListener("resize", resizeSnow);

// flakes
let flakes = [];
const totalFlakes = 120;

function newFlake() {
  return {
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height - snowCanvas.height,
    r: Math.random() * 3 + 1,
    vx: (Math.random() * 0.5 - 0.25) * SPEED_MULTIPLIER,
    vy: (Math.random() * 1 + 0.5) * SPEED_MULTIPLIER,
    swing: Math.random() * Math.PI * 2,
    swingAmp: (Math.random() * 12 + 6)
  };
}

flakes = Array.from({ length: totalFlakes }, newFlake);

let lastFrame = performance.now();
function snowAnimation(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

  for (let f of flakes) {
    f.y += f.vy;
    f.swing += dt;
    f.x += Math.sin(f.swing) * f.swingAmp * dt + f.vx;

    if (f.y > snowCanvas.height + 12) {
      Object.assign(f, newFlake());
      f.y = -10;
    }

    const grd = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.5);
    grd.addColorStop(0, "rgba(255,255,255,0.95)");
    grd.addColorStop(0.6, "rgba(255,255,255,0.45)");
    grd.addColorStop(1, "rgba(255,255,255,0)");

    ctx.beginPath();
    ctx.fillStyle = grd;
    ctx.arc(f.x, f.y, f.r * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(snowAnimation);
}

requestAnimationFrame(snowAnimation);
