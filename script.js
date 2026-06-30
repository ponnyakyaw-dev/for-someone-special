const giftBox = document.getElementById("giftBox");
const hiddenMessage = document.getElementById("hiddenMessage");
const againBtn = document.getElementById("againBtn");
const floatingText = document.getElementById("floatingText");
const canvas = document.getElementById("petalCanvas");
const ctx = canvas.getContext("2d");

let petals = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createPetals(count = 80) {
  for (let i = 0; i < count; i++) {
    petals.push({
      x: random(0, canvas.width),
      y: random(-canvas.height, canvas.height),
      size: random(7, 18),
      speed: random(0.7, 2.3),
      drift: random(-1.2, 1.2),
      rotation: random(0, Math.PI * 2),
      rotationSpeed: random(-0.025, 0.025),
      alpha: random(0.45, 0.95)
    });
  }
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.alpha;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(p.size, -p.size / 2, p.size, p.size / 2, 0, p.size);
  ctx.bezierCurveTo(-p.size, p.size / 2, -p.size, -p.size / 2, 0, -p.size);
  ctx.fillStyle = "#ff8fbd";
  ctx.fill();
  ctx.restore();
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  petals.forEach((p) => {
    p.y += p.speed;
    p.x += Math.sin(p.y * 0.01) + p.drift;
    p.rotation += p.rotationSpeed;

    if (p.y > canvas.height + 30) {
      p.y = random(-150, -20);
      p.x = random(0, canvas.width);
    }

    drawPetal(p);
  });

  requestAnimationFrame(animatePetals);
}

createPetals(45);
animatePetals();

function burstEmoji() {
  const icons = ["💗", "🌸", "🌹", "✨", "🦋", "💕", "🌷", "💞"];
  for (let i = 0; i < 70; i++) {
    const item = document.createElement("div");
    item.className = i % 3 === 0 ? "flower" : i % 3 === 1 ? "heart" : "sparkle";
    item.textContent = icons[Math.floor(Math.random() * icons.length)];
    item.style.left = `${random(6, 94)}vw`;
    item.style.bottom = `${random(-10, 16)}vh`;
    item.style.fontSize = `${random(18, 44)}px`;
    item.style.animationDuration = `${random(3.2, 5.8)}s`;
    document.body.appendChild(item);

    setTimeout(() => item.remove(), 6000);
  }
}

function floatLoveWords() {
  const words = [
    "I care about you",
    "Please smile",
    "You matter to me",
    "No misunderstanding",
    "I am sorry",
    "Talk to me"
  ];

  for (let i = 0; i < 10; i++) {
    const word = document.createElement("div");
    word.className = "floating-word";
    word.textContent = words[Math.floor(Math.random() * words.length)];
    word.style.left = `${random(8, 72)}vw`;
    word.style.top = `${random(16, 78)}vh`;
    word.style.animationDelay = `${random(0, 1.8)}s`;
    floatingText.appendChild(word);

    setTimeout(() => word.remove(), 6500);
  }
}

function openGift() {
  giftBox.classList.add("open");
  hiddenMessage.classList.add("show");
  burstEmoji();
  floatLoveWords();
  createPetals(35);

  setTimeout(() => {
    hiddenMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 500);
}

giftBox.addEventListener("click", openGift);
giftBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    openGift();
  }
});

againBtn.addEventListener("click", () => {
  burstEmoji();
  floatLoveWords();
  createPetals(25);
});
