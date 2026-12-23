const tree = document.getElementById("tree");
const colors = ["#ffffff", "#7cf7ff", "#ffd166", "#ff8fab"];
const total = 110;

for (let i = 0; i < total; i++) {
  const t = i / total;
  const dot = document.createElement("span");
  dot.className = "sparkle";

  const y = 42 + t * 290;
  const radius = t * 115;
  const angle = i * 0.55;
  const size = 3 + (i % 3) * 1.5;

  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.top = `${y}px`;
  dot.style.setProperty("--glow", colors[i % colors.length]);
  dot.style.animationDelay = `${(i % 10) * 0.15}s`;
  dot.style.transform = `translateX(-50%) rotateY(${angle}rad) translateZ(${radius}px)`;

  tree.appendChild(dot);
}
