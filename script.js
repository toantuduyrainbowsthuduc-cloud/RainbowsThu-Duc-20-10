const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const petals = [];
const petalImg = new Image();
petalImg.src = "image/canh-hoa-roi.png";
const music = document.getElementById("music");

function createPetal() {
  const petal = {
    x: Math.random() * canvas.width,
    y: -50,
    speedY: 1 + Math.random() * 2,
    speedX: Math.random() * 1 - 0.5,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 2 - 1,
    size: 40 + Math.random() * 25,
  };
  petals.push(petal);
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let petal of petals) {
    petal.y += petal.speedY;
    petal.x += petal.speedX;
    petal.rotation += petal.rotationSpeed;

    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate((petal.rotation * Math.PI) / 180);
    ctx.drawImage(petalImg, -petal.size / 2, -petal.size / 2, petal.size, petal.size);
    ctx.restore();
  }

  requestAnimationFrame(animatePetals);
}

// Hiệu ứng cánh hoa rơi 5 giây
petalImg.onload = () => {
  const interval = setInterval(createPetal, 150);
  setTimeout(() => clearInterval(interval), 5000);
  animatePetals();
};

// Hoa nở (5 giây)
gsap.to("#flower", {
  scale: 1,
  duration: 5,
  ease: "elastic.out(1, 0.5)"
});

// Hiện chữ sau 5 giây
gsap.to("#text", {
  opacity: 1,
  delay: 5,
  duration: 2,
  ease: "power2.inOut"
});

// 🌟 Fade out toàn cảnh (chữ, hoa, nhạc) sau 13 giây
setTimeout(() => {
  gsap.to("#text", {
    opacity: 0,
    duration: 2,
    ease: "power1.inOut"
  });

  gsap.to("#flower", {
    scale: 0.7,
    opacity: 0.8,
    duration: 2,
    ease: "power1.inOut"
  });

  const fadeOutMusic = setInterval(() => {
    if (music.volume > 0.05) {
      music.volume -= 0.05;
    } else {
      music.volume = 0;
      music.pause();
      clearInterval(fadeOutMusic);
    }
  }, 200);
}, 13000);
