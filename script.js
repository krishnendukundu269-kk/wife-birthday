const heartsLayer = document.getElementById("hearts");
const heartSymbols = ["♡", "♥", "✧", "❀"];

function makeHeart(x = Math.random() * 100) {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left = `${x}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 10500);
}
setInterval(() => makeHeart(), 850);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("openBtn").addEventListener("click", () => {
  document.getElementById("surprise").scrollIntoView({ behavior: "smooth" });
  for (let i = 0; i < 22; i++) setTimeout(() => makeHeart(15 + Math.random() * 70), i * 70);
});

const toast = document.getElementById("toast");
let toastTimer;
document.getElementById("heartBtn").addEventListener("click", () => {
  for (let i = 0; i < 45; i++) setTimeout(() => makeHeart(5 + Math.random() * 90), i * 35);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
});
