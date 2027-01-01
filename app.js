"use strict";
const canvas = document.getElementById("city");
const ctx = canvas.getContext("2d");
const TILE_W = 96, TILE_H = 48, ORIGIN_X = 480, ORIGIN_Y = 90;
let houses = [], grid = { width: 8, height: 8 }, evening = false, query = "";
let hitBoxes = [];

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return `rgb(${r},${g},${b})`;
}
function iso(x, y) {
  return [ORIGIN_X + (x - y) * TILE_W / 2, ORIGIN_Y + (x + y) * TILE_H / 2];
}
function poly(points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,.12)"; ctx.stroke();
}
function drawPlot(x, y, taken) {
  const [cx, cy] = iso(x, y);
  poly([[cx, cy], [cx + TILE_W/2, cy + TILE_H/2], [cx, cy + TILE_H], [cx - TILE_W/2, cy + TILE_H/2]],
       taken ? "#95d5b2" : (evening ? "#2d6a4f" : "#b7e4c7"));
}
function drawHouse(h) {
  const [cx, cy] = iso(h.plot.x, h.plot.y);
  const w = 30, depth = 15, height = 34 * h.floors, base = cy + TILE_H / 2;
  const match = !query || (h.owner + " " + h.name).toLowerCase().includes(query);
  ctx.globalAlpha = match ? 1 : 0.25;
  poly([[cx - w, base - depth], [cx, base], [cx, base - height], [cx - w, base - depth - height]], shade(h.wall, 0.82));
  poly([[cx + w, base - depth], [cx, base], [cx, base - height], [cx + w, base - depth - height]], shade(h.wall, 1.05));
  poly([[cx - w - 4, base - depth - height], [cx, base - height - 22], [cx + w + 4, base - depth - height],
        [cx, base - depth * 2 - height]], h.roof);
  ctx.fillStyle = evening ? "#ffd60a" : "#457b9d";
  for (let f = 0; f < h.floors; f++) {
    ctx.fillRect(cx - 20, base - 26 - f * 34, 10, 12);
    ctx.fillRect(cx + 10, base - 26 - f * 34, 10, 12);
  }
  ctx.fillStyle = "#6f4e37"; ctx.fillRect(cx - 5, base - 20, 10, 20);
  if (h.garden === "tree") {
    ctx.fillStyle = "#6f4e37"; ctx.fillRect(cx + 34, base - 14, 4, 14);
    ctx.fillStyle = "#2d6a4f"; ctx.beginPath(); ctx.arc(cx + 36, base - 24, 13, 0, 7); ctx.fill();
  } else if (h.garden === "flowers") {
    ["#ef476f", "#ffd166", "#c77dff"].forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx - 38 + i * 12, base - 4, 5, 0, 7); ctx.fill();
    });
  }
  ctx.globalAlpha = 1;
  hitBoxes.push({ house: h, x: cx - w, y: base - depth - height - 22, w: w * 2, h: height + depth + 22 });
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hitBoxes = [];
  const taken = new Set(houses.map(h => h.plot.x + "," + h.plot.y));
  for (let y = 0; y < grid.height; y++)
    for (let x = 0; x < grid.width; x++) drawPlot(x, y, taken.has(x + "," + y));
  [...houses].sort((a, b) => (a.plot.x + a.plot.y) - (b.plot.x + b.plot.y)).forEach(drawHouse);
  document.getElementById("count").textContent =
    `${houses.length} houses built, ${grid.width * grid.height - houses.length} plots still empty.`;
}
canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  const mx = (e.clientX - r.left) * canvas.width / r.width;
  const my = (e.clientY - r.top) * canvas.height / r.height;
  const hit = [...hitBoxes].reverse().find(b => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
  if (hit) {
    const h = hit.house;
    document.getElementById("info").innerHTML =
      `<h2>${escapeHtml(h.name)}</h2><p>Home of <strong>${escapeHtml(h.owner)}</strong> - plot (${h.plot.x}, ${h.plot.y}), ${h.floors} floor(s), garden: ${escapeHtml(h.garden)}.</p>`;
  }
});
if (localStorage.getItem("follower-city-evening") === "1") {
  evening = true;
  document.body.classList.add("evening");
  document.getElementById("theme").textContent = "Daytime";
}
document.getElementById("theme").addEventListener("click", (e) => {
  evening = !evening;
  localStorage.setItem("follower-city-evening", evening ? "1" : "0");
  document.body.classList.toggle("evening", evening);
  e.target.textContent = evening ? "Daytime" : "Evening";
  draw();
});
document.getElementById("search").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase(); draw();
});
function designerSnippet() {
  const owner = document.getElementById("d-owner").value.trim() || "Your Name";
  const entry = {
    id: owner.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "your-username",
    owner,
    name: document.getElementById("d-name").value.trim() || "My House",
    plot: { x: Number(document.getElementById("d-x").value), y: Number(document.getElementById("d-y").value) },
    wall: document.getElementById("d-wall").value,
    roof: document.getElementById("d-roof").value,
    floors: Number(document.getElementById("d-floors").value),
    garden: document.getElementById("d-garden").value
  };
  document.getElementById("d-json").value = JSON.stringify(entry, null, 2) + ",";
}
document.querySelectorAll("#designer input, #designer select")
  .forEach(el => el.addEventListener("input", designerSnippet));
document.getElementById("d-copy").addEventListener("click", async (e) => {
  await navigator.clipboard.writeText(document.getElementById("d-json").value);
  e.target.textContent = "Copied!";
  setTimeout(() => e.target.textContent = "Copy JSON snippet", 1500);
});
fetch("data/houses.json")
  .then(r => r.json())
  .then(data => { houses = data.houses; grid = data.grid; draw(); designerSnippet(); })
  .catch(() => {
    document.getElementById("info").innerHTML =
      "<h2>Could not load the city</h2><p>Please run a local server: <code>python3 -m http.server 8000</code></p>";
  });
