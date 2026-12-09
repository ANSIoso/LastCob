/* Logica delle pagine pacco1.html ... pacco4.html.
   Il numero del pacco è nell'attributo data-pacco del <body>; il contenuto arriva da pool.js. */
(function () {
  const $ = id => document.getElementById(id);
  const n = parseInt(document.body.dataset.pacco, 10) || 1;
  const pool = (window.POOL && window.POOL[n]) || [];
  const gift = $("gift"), lead = $("lead"), reveal = $("reveal"), again = $("again");
  const storeKey = "pacco-" + n + "-ultimo";
  let last = -1;
  try { last = parseInt(sessionStorage.getItem(storeKey), 10); if (isNaN(last)) last = -1; } catch (e) {}

  if (n % 2 === 0) gift.classList.add("g");
  $("eyebrow").textContent = "Pacco sorpresa " + n;

  // Precarica le immagini così l'apertura è istantanea
  pool.forEach(item => { if (item.img) { const im = new Image(); im.src = item.img; } });

  function pick() {
    if (!pool.length) return -1;
    if (pool.length === 1) return 0;
    let i;
    do { i = Math.floor(Math.random() * pool.length); } while (i === last);
    return i;
  }

  function show(i) {
    reveal.textContent = "";
    reveal.classList.remove("has-img");
    if (i < 0) {
      const p = document.createElement("p");
      p.textContent = "Questo pacco è ancora vuoto: aggiungi frasi o immagini in pool.js.";
      reveal.appendChild(p);
    } else {
      const item = pool[i];
      if (item.img) {
        reveal.classList.add("has-img");
        const im = document.createElement("img");
        im.src = item.img; im.alt = item.alt || "";
        im.onerror = () => { im.replaceWith(Object.assign(document.createElement("p"), { textContent: "Immagine non trovata: " + item.img })); };
        reveal.appendChild(im);
      }
      if (item.testo) {
        const p = document.createElement("p");
        p.textContent = item.testo;
        reveal.appendChild(p);
      }
    }
    // riavvia l'animazione di comparsa
    reveal.hidden = true; void reveal.offsetWidth; reveal.hidden = false;
  }

  function open() {
    if (gift.classList.contains("opened")) return;
    const i = pick();
    last = i;
    try { sessionStorage.setItem(storeKey, String(i)); } catch (e) {}
    gift.classList.add("opened");
    gift.setAttribute("aria-label", "Pacco aperto");
    lead.textContent = "Ecco la tua sorpresa!";
    setTimeout(() => {
      show(i);
      again.hidden = false;
      reveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 350);
  }

  function close() {
    gift.classList.remove("opened");
    gift.setAttribute("aria-label", "Apri il pacco");
    reveal.hidden = true;
    again.hidden = true;
    lead.textContent = "Tocca il pacco per aprirlo";
    window.scrollTo({ top: 0, behavior: "smooth" });
    gift.focus({ preventScroll: true });
  }

  gift.addEventListener("click", open);
  again.addEventListener("click", close);
})();

/* Neve */
(function () {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.getElementById("snow"), ctx = cv.getContext("2d");
  let w, h, flakes = [];
  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener("resize", size);
  for (let i = 0; i < 60; i++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.6, v: .3 + Math.random() * .8, d: Math.random() * Math.PI * 2 });
  (function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    flakes.forEach(f => {
      f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .4;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      if (f.x > w + 5) f.x = -5;
      if (f.x < -5) f.x = w + 5;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    });
    requestAnimationFrame(tick);
  })();
})();
