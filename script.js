// const canvas = document.getElementById("fireworks");
// const ctx = canvas.getContext("2d");
// const btn = document.getElementById("firework-btn");
// const music = document.getElementById("diwaliMusic");

// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// let particles = [];

// class Particle {
//   constructor(x, y, color) {
//     this.x = x;
//     this.y = y;
//     this.color = color;
//     this.radius = Math.random() * 3 + 2;
//     this.speedX = (Math.random() - 0.5) * 10;
//     this.speedY = (Math.random() - 0.5) * 10;
//     this.life = 100;
//   }
//   update() {
//     this.x += this.speedX;
//     this.y += this.speedY;
//     this.life--;
//   }
//   draw() {
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
//     ctx.fillStyle = this.color;
//     ctx.fill();
//   }
// }

// function createFirework(x, y) {
//   const colors = ["#ff0000", "#ffff00", "#00ff00", "#00ffff", "#ff00ff", "#ff6600"];
//   for (let i = 0; i < 50; i++) {
//     const color = colors[Math.floor(Math.random() * colors.length)];
//     particles.push(new Particle(x, y, color));
//   }
// }

// function animate() {
//   ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
//   ctx.fillRect(0, 0, canvas.width, canvas.height);
//   particles.forEach((p, i) => {
//     p.update();
//     p.draw();
//     if (p.life <= 0) particles.splice(i, 1);
//   });
//   requestAnimationFrame(animate);
// }
// animate();

// canvas.addEventListener("click", (e) => createFirework(e.x, e.y));
// btn.addEventListener("click", () => {
//   createFirework(window.innerWidth / 2, window.innerHeight / 2);
//   music.play();
// });
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const wishBtn = document.getElementById("wishBtn");
const nameInput = document.getElementById("nameInput");
const wishMessage = document.getElementById("wishMessage");
const shareSection = document.getElementById("shareSection");
const shareLink = document.getElementById("shareLink");
const copyBtn = document.getElementById("copyBtn");
const music = document.getElementById("diwaliMusic");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = Math.random() * 3 + 2;
    this.speedX = (Math.random() - 0.5) * 10;
    this.speedY = (Math.random() - 0.5) * 10;
    this.life = 100;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function createFirework(x, y) {
  const colors = ["#ff0000", "#ffff00", "#00ff00", "#00ffff", "#ff00ff", "#ff6600"];
  for (let i = 0; i < 60; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    particles.push(new Particle(x, y, color));
  }
}

function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.life <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
animate();

// --- Personalized Greeting ---
wishBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    wishMessage.textContent = "Please enter your name first 😊";
    return;
  }

  displayWish(name);
  generateShareLink(name);
  music.play();

  for (let i = 0; i < 5; i++) {
    createFirework(
      window.innerWidth / 2 + (Math.random() * 200 - 100),
      window.innerHeight / 2 + (Math.random() * 100 - 50)
    );
  }
});

function displayWish(name) {
  wishMessage.innerHTML = `🎆 Happy Diwali, <span style="color: gold;">${name}</span>! 🪔<br>May your life sparkle with happiness and prosperity!`;
  shareSection.style.display = "block";
}

function generateShareLink(name) {
  const baseURL = window.location.origin + window.location.pathname;
  const url = `${baseURL}?name=${encodeURIComponent(name)}`;
  shareLink.value = url;
}

copyBtn.addEventListener("click", () => {
  shareLink.select();
  document.execCommand("copy");
  copyBtn.textContent = "Copied! ✅";
  setTimeout(() => (copyBtn.textContent = "Copy Link 📋"), 2000);
});

// --- Auto-load from shared link ---
window.addEventListener("load", () => {
  const params = new URLSearchParams(window.location.search);
  const userName = params.get("name");
  if (userName) {
    displayWish(userName);
    music.play();
    for (let i = 0; i < 8; i++) {
      createFirework(
        window.innerWidth / 2 + (Math.random() * 200 - 100),
        window.innerHeight / 2 + (Math.random() * 100 - 50)
      );
    }
  }
});

canvas.addEventListener("click", (e) => createFirework(e.x, e.y));
