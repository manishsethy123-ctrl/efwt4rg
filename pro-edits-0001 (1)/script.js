const F = ["", "f1", "f2", "f3", "f4"],
  el = (c) => {
    const e = document.createElement("i");
    e.className = "ph " + c;
    return e;
  };
for (let i = 0; i < 16; i++) strip.append(el(F[(i % 8) % 5]));
for (let i = 0; i < 31; i++) {
  const b = document.createElement("button");
  b.textContent = i + 1;
  if (!i) b.style.gridColumnStart = 3;
  b.disabled = i < 15;
  b.onclick = () => {
    days.querySelector(".on")?.classList.remove("on");
    b.className = "on";
    const d = i + 1 + " December 2026";
    pick.textContent = d;
    wa.href =
      "https://wa.me/919777072683?text=" +
      encodeURIComponent("Hi Manish, are you free on " + d + "?");
  };
  days.append(b);
}
const T = [...Array(14)].map((_, i) => {
  const e = el(F[i % 5]);
  stage.append(e);
  return e;
});
function walk() {
  const p = Math.max(0, -document.getElementById("work").getBoundingClientRect().top) / innerHeight;
  T.forEach((e, i) => {
    const z = -i * 320 + p * 1300 - 200,
      x = (i % 2 ? 1 : -1) * innerWidth * 0.28,
      y = ((i % 3) - 1) * innerHeight * 0.22;
    e.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px)`;
    e.style.opacity = z > 450 ? 0 : Math.max(0, 1 + z / 3500);
  });
  stage.firstElementChild.style.opacity = 1 - p;
}
addEventListener("scroll", walk, { passive: true });
walk();
