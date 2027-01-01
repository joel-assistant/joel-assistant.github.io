{
const V = document.body.dataset.v, $ = id => document.getElementById(id), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), press = (box, b) => box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));

// V3's colours: background, raised, text, main, second, light look?, third
const V3 = { Ember: ["#0b0708", "#1a1213", "#f6f1f0", "#ff3b30", "#ffb27a", 0, "#ff5a7d"], Cosmos: ["#06070d", "#12141f", "#eef0f8", "#8ea6ff", "#ffc48c", 0, "#ff5f8f"], Orchid: ["#100a10", "#1e141d", "#f5f0f4", "#ff3ea5", "#ffb066"], Copper: ["#120d09", "#211912", "#f6f0e8", "#ff9447", "#74d3c6"], Citrus: ["#0c1007", "#181e10", "#f2f5ea", "#c4ee37", "#4fd68c"], Moss: ["#0a110c", "#152018", "#eef4ee", "#7ed48a", "#f0cf85"], Lagoon: ["#061215", "#0f2126", "#eaf5f5", "#2fdcc6", "#ffcf7a"], Arctic: ["#0b131a", "#16222c", "#eef5fa", "#d2ecff", "#5fa8ff"], Cobalt: ["#0a0f2c", "#151c44", "#eef1ff", "#6391ff", "#ffe066"], Plum: ["#110c1a", "#1f172d", "#f3effa", "#b698ff", "#ff97c2"], Mono: ["#070708", "#161618", "#f2f2f3", "#f0f0f2", "#8d929c"], Paper: ["#eef0ee", "#ffffff", "#171a1c", "#d8371b", "#1d68dc", 1], Sand: ["#efe6d6", "#fbf6ec", "#231d16", "#b3431b", "#22706a", 1] };
// V1's and V2's colours, and for V2 a picture of his window in each
const old = (bg, pane, a, b, pic) => [bg, pane, "#f1f5f4", a, b, 0, 0, pic];
const V2 = { Violet: old("#0b0a14", "#1a1728", "#9b8aff", "#c9bfff", "v2"), Arc: old("#050d14", "#0f1d28", "#38c6ff", "#a8e6ff", "v2-arc"), Iron: old("#120909", "#241413", "#ff5a45", "#ffc46b", "v2-iron"), Frost: old("#0a0f14", "#17202a", "#cfe9ff", "#8fc4f0", "v2-frost"), Matrix: old("#050e0a", "#0f1f17", "#2bff88", "#a6ffd0", "v2-matrix"), Stealth: old("#100913", "#20142a", "#ff86d9", "#b48aff", "v2-stealth-pink") };
const V1 = { Matrix: old("#04100c", "#0d2019", "#35f59a", "#a6ffd6"), Arc: old("#050d14", "#0f1d28", "#38c6ff", "#a8e6ff"), Iron: old("#120909", "#241413", "#ff5a45", "#ffc46b"), Frost: old("#0a0f14", "#17202a", "#cfe9ff", "#8fc4f0"), Stealth: old("#0c0a16", "#1a1728", "#a48bff", "#d3c8ff") };
const LOOKS = { 1: V1, 2: V2, 3: V3 }[V];
function wear(name) {
  const [bg, pane, ink, a, b, day, c, pic] = LOOKS[name], s = document.documentElement.style, A = rgb(a), B = rgb(b), lum = (A[0] * .3 + A[1] * .59 + A[2] * .11) / 255;
  for (const [k, v] of Object.entries({ bg, pane, ink, a, on: lum > .38 ? "#140808" : "#ffffff", dim: `rgba(${rgb(ink)},.7)`, line: `rgba(${rgb(ink)},.14)` })) s.setProperty("--" + k, v);
  s.colorScheme = day ? "light" : "dark"; Object.assign(Galaxy, { a: A, b: B, c: c ? rgb(c) : A.map((v, i) => Math.round((v + B[i]) / 2)), day: day ? 1 : 0, moved: true }); if (pic) $("window-shot").src = `img/${pic}.webp`;
}
$("dots").insertAdjacentHTML("beforeend", Object.entries(LOOKS).map(([n, l], i) => `<button data-n="${n}" title="${n}" aria-label="${n}" aria-pressed="${!i}"><i style="background:linear-gradient(135deg,${l[3]} 50%,${l[4]} 50%)"></i></button>`).join(""));
$("dots").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { press($("dots"), b); wear(b.dataset.n); } });

// The galaxy lives where #space is, and answers examples
function place() { const r = $("space").getBoundingClientRect(), y = r.top + scrollY, R = V === "3" ? Math.min(r.width * .46, r.height * .62) : Math.min(r.width * .44, r.height * .47); Galaxy.at(r.left + r.width / 2, y + r.height / 2, R, .5, .5); Galaxy.moved = true; }
const ASKS = V === "1" ? [["Timer", "Set a timer for 10 minutes for the pasta", "Done. 10 minute pasta timer is running."], ["Weather", "What's the weather like tonight?", "It's 24 degrees and clear. Perfect evening for a walk."], ["Apps", "Open Spotify", "Opening Spotify."], ["Screen", "Explain this error", "The file it wants has moved. Put it back and try again."], ["Focus", "Start a 25 minute focus session", "25 minutes, starting now. I'll keep quiet."]]
  : V === "2" ? [["Files", "Rename these photos by date", "Done, 32 photos renamed. Say undo if you don't like it."], ["Excel", "Add up column C", "The total is 1,240. I've put it in C18."], ["Memory", "What do you remember about me?", "You like short answers, and you take the 8:15 train."], ["Email", "Reply that I'll be there", "Here's the reply. Shall I send it?"], ["Colour", "Change the theme to iron", "Red it is."]]
  : [["Timer", "Set a timer for 10 minutes for the pasta", "Done. 10 minute pasta timer is running."], ["Weather", "What's the weather like tonight?", "It's 15 degrees with light rain. Take an umbrella if you're heading out."], ["Files", "Tidy up my downloads", "I'd sort 48 files into five folders. Have a look before I move anything."], ["Screen", "What's on my screen?", "A spreadsheet of your March costs. The total in B14 is missing two rows."], ["Email", "Anything important in my mail?", "One thing. Sam wants the drawings by Thursday. Shall I write back?"]];
let turn = 0, timers = [], mine = false; const later = (f, ms) => timers.push(setTimeout(f, ms));
function ask(i) {
  turn = i; timers.forEach(clearTimeout); timers = []; const [, q, a] = ASKS[i]; press($("chips"), $("chips").querySelectorAll("button")[i]);
  $("you").textContent = q; $("joel").textContent = ""; Galaxy.state = "thinking";
  later(() => { Galaxy.state = "speaking"; $("joel").textContent = a; }, 1100); later(() => { Galaxy.state = "ready"; }, 4600); if (!mine) later(() => ask((turn + 1) % ASKS.length), 8000);
}
$("chips").insertAdjacentHTML("beforeend", ASKS.map(a => `<button aria-pressed="false">${a[0]}</button>`).join(""));
$("chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { mine = true; ask([...$("chips").querySelectorAll("button")].indexOf(b)); } });
$("space").addEventListener("click", () => { mine = true; ask((turn + 1) % ASKS.length); });
addEventListener("resize", place); addEventListener("scroll", () => { if (!$("yours")?.dataset.near) Galaxy.offY = scrollY; Galaxy.moved = true; document.body.classList.toggle("down", scrollY > 20); }, { passive: true });
const shown = {}; function wake(who, on) { shown[who] = on; clearTimeout(shown.t); shown.t = setTimeout(() => Galaxy.run(!!(shown.hero || shown.yours))); }
const inView = new IntersectionObserver(es => wake("hero", es.at(-1).isIntersecting)); inView.observe(document.querySelector(".hero"));
Galaxy.style = V === "3" ? 2 : 0; wear(Object.keys(LOOKS)[0]); Galaxy.offY = scrollY; place(); document.fonts.ready.then(place);
if (matchMedia("(prefers-reduced-motion:reduce)").matches) { mine = true; $("you").textContent = ASKS[0][1]; $("joel").textContent = ASKS[0][2]; } else ask(0);

if (V === "3") {
// What's new
const PAGES = [["home", "Home", "The galaxy, the chat and everything else one click away."], ["today", "Today", "Weather, what's next, to-dos, timers and habits on one page."], ["tools", "Tools", "Twenty jobs for your laptop, like finding duplicates, tidying folders and renaming scans. Ten need no AI key."], ["diary", "Diary", "He writes a short entry each evening about your day together. You can edit or delete it."], ["calendar", "Calendar", "Your Google, Outlook and Apple calendars together."], ["orbit", "Three shapes", "Galaxy, Classic or Orbit, in thirteen colours or your own mix. This is Orbit in Lagoon."], ["keys", "AI keys", "Pick from 23 AIs. Add several, and when one reaches its limit he carries on with the next."]];
$("tabs").innerHTML = PAGES.map(([k, n], i) => `<button role="tab" data-k="${k}" aria-selected="${!i}">${n}</button>`).join("");
function show(k) { const p = PAGES.find(x => x[0] === k); $("tabs").querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.k === k)); $("shot").src = `img/v3-${k}.webp`; $("shot").alt = `JOEL V3: ${p[1]}`; $("shotText").textContent = p[2]; }
$("tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.k); }); $("shotText").textContent = PAGES[0][2];

// Things to say
const SAY = [["Open Spotify and play something calm", "Apps, music, volume and windows"], ["Find the invoice from March", "Describe a file and he looks for it"], ["Remind me to call Mum at six", "Reminders, timers and focus sessions"], ["Explain this error", "He looks at your screen and tells you what it means"], ["Read my new emails", "And he writes back, once you say yes"], ["What did I do yesterday?", "He keeps a diary you can read and edit"]];
$("say").innerHTML = SAY.map(([q, t]) => `<div><q>${q}</q><p>${t}</p></div>`).join("");
}

// Movement while scrolling. Without it (no script, or reduced motion) everything simply stands in place.
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const all = q => [...document.querySelectorAll(q)], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), soft = t => t * t * (3 - 2 * t);
  // Text and lists rise into place, one after the other
  const come = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { come.unobserve(e.target); e.target.classList.add("came"); e.target.classList.remove("wait"); setTimeout(() => e.target.classList.remove("came"), 1600); } }), { rootMargin: "0px 0px -8% 0px" });
  const items = all("section:not(.hero) h2, .lead, .tabs button, .say>div, .two h3, .two li, .two p, .asks, .three>div, .top .btn, .win h3, .win>div>p, .win .btn, .win li, section:not(.hero)>p").filter(x => !x.closest("#yours"));
  items.forEach(x => { if (x.getBoundingClientRect().top < innerHeight) return; x.style.setProperty("--i", Math.min(6, [...x.parentElement.children].indexOf(x))); x.classList.add("wait"); come.observe(x); });
  // Pictures grow to full size, phones settle from different heights
  const grow = all(".tour figure, .big, .win>img"), phones = innerWidth > 640 ? all(".phones figure") : []; grow.forEach(x => x.classList.add("grow"));
  // Make him yours: the page keeps still while his shape and colours change
  const yours = $("yours"), ME = [[2, "Ember"], [1, "Lagoon"], [0, "Citrus"], [2, "Orchid"], [1, "Paper"]], SHAPES = ["Classic", "Orbit", "Galaxy"];
  const roomy = matchMedia("(min-height:520px)"); let at = -1;
  function pin() { if (yours) yours.classList.toggle("pin", roomy.matches); }
  function be(i) {  // -1: back to the colour picked at the top
    if (i === at) return; at = i; const [shape, look] = ME[Math.max(0, i)];
    Galaxy.style = i < 0 ? 2 : shape; wear(i < 0 ? $("dots").querySelector("[aria-pressed=true]").dataset.n : look); $("hey").lastElementChild.textContent = `${SHAPES[shape]} in ${look}`;
  }
  let near = false; if (yours) new IntersectionObserver(es => { near = es.at(-1).isIntersecting; yours.dataset.near = near && roomy.matches ? 1 : ""; wake("yours", near && roomy.matches); move(); }, { rootMargin: "300px 0px" }).observe(yours);
  const words = document.querySelector(".words"), live = $("said"); let seen = scrollY;
  function move() {
    const H = innerHeight, mid = y => 1 - clamp(y / H);
    const s = clamp(seen / H); words.style.transform = `translateY(${innerWidth > 900 ? s * 90 : 0}px)`; words.style.opacity = live.style.opacity = 1 - clamp(s * 1.5 - .15);
    if (!(near && roomy.matches)) Galaxy.at(spot[0], spot[1], spot[2] * (1 + s * .9), .5 + s * .35, .5); Galaxy.dim = clamp(s * 1.2 - .5); Galaxy.moved = true;
    const gap = seen - scrollY;
    for (const g of grow) { const t = soft(clamp(mid(g.parentElement.getBoundingClientRect().top - gap) * 1.7)); g.style.transform = `scale(${.86 + .14 * t})`; }
    phones.forEach((f, i) => { const t = soft(clamp(mid(f.parentElement.getBoundingClientRect().top - gap) * 1.5)); f.style.transform = `translateY(${(1 - t) * (70 + i * 70)}px)`; });
    if (yours && near && roomy.matches) {
      const r = yours.getBoundingClientRect(), p = clamp((68 - r.top + gap) / (r.height - H + 68)) * ME.length, i = Math.min(ME.length - 1, Math.floor(p)), f = p - i, n = ME.length - 1;
      const edge = Math.min(i ? f : 1, i < n ? 1 - f : 1), turn = soft(clamp(edge / .2)), R = Math.min(innerWidth * .4, H * .33), hey = $("hey").lastElementChild;
      be(r.top < H * .5 && r.bottom > H * .5 ? i : -1);
      Galaxy.offY = 0; Galaxy.dim = Math.max((1 - turn) * .95, clamp((r.top - 68) / H * 1.6), clamp((H - r.bottom) / H * 1.6)); Galaxy.at(innerWidth / 2, 68 + (H - 68) * .5, R * (.75 + .25 * turn), .5, .5);
      hey.style.opacity = turn; hey.style.transform = `translateY(${(1 - turn) * (f < .5 ? 24 : -24)}px)`;
    } else if (yours) { be(-1); Galaxy.offY = scrollY; }
  }
  let spot = [0, 0, 1], going = false;
  function measure() { const r = $("space").getBoundingClientRect(); spot = [r.left + r.width / 2, r.top + scrollY + r.height / 2, V === "3" ? Math.min(r.width * .46, r.height * .62) : Math.min(r.width * .44, r.height * .47)]; pin(); move(); }
  function glide() { seen += (scrollY - seen) * .18; if (Math.abs(scrollY - seen) < .5) { seen = scrollY; going = false; } move(); if (going) requestAnimationFrame(glide); }
  addEventListener("scroll", () => { if (!going) { going = true; requestAnimationFrame(glide); } }, { passive: true });
  addEventListener("resize", measure); document.fonts.ready.then(measure); addEventListener("load", measure); measure();
}
}
