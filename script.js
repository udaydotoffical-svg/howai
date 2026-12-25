document.getElementById("train").addEventListener("click", () => {
  const t = document.getElementById("input").value.toLowerCase().trim();
  const w = t.split(/\s+/);
  const c = {};

for (let i = 0; i < w.length - 1; i++) {
    const a = w[i];
    const b = w[i + 1];
    if (!c[a]) c[a] = {};
    c[a][b] = (c[a][b] || 0) + 1;
  }

  let cw = w[0];
  let s = cw;

  for (let n = 0; n < 15; n++) {
    if (!c[cw]) break;

    const bg = [];
    for (const o in c[cw]) {
      for (let i = 0; i < c[cw][o]; i++) {
        bg.push(o);
      }
    }

    cw = bg[Math.floor(Math.random() * bg.length)];
    s = s + " " + cw;
  }

  document.getElementById("counts").textContent = s;
});