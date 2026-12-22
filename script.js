const rows = s => s.split(";").map(r => r.split("|")).map(([n, p, u, note]) => ({ n, p: p ? +p : null, u: u ? +u : null, note }));
const mats = (p, names) => names.split(";").map(n => ({ n, p, u: null }));
const PULL = { first: null, after: null };
const pullCost = n => Math.min(n, 50) * PULL.first + Math.max(0, n - 50) * PULL.after;
const pullText = n => cur === "php" && PULL.first !== null && PULL.after !== null ? "₱" + pullCost(n) : "Ask for price";
const DATA = {
  Maintenance: ["", {
    Daily: rows("Commissions|15|0.5;Resin burn|15|0.5;Commissions + resin burn|25|1"),
    Weekly: rows("Commissions|80|2;Resin burn|80|2;Commissions + resin burn|120|3;BP task|50"),
    Monthly: rows("Commissions|300|6;Resin burn|300|6;Commissions + resin burn|500|10;Commissions + resin burn + BP task|450;Commissions, resin and endgame|850|15;Commissions, resin and events|850|15;Full package|1000|18|Commissions, resin, endgame and all events"),
    Patch: rows("Commissions|500|10;Resin burn|500|10;Commissions + resin burn|750|13;Commissions + resin burn + BP task|600;Commissions, resin and endgame|1150|20;Commissions, resin and events|1150|20;Full package|1300|22.5|Commissions, resin, endgame and all events")
  }],
  Ascension: ["", {
    Character: rows("Phase 1|0|0;Phase 2|10|0.5;Phase 3|25|1;Phase 4|40|1.5;Phase 5|60|2;Phase 6|100|3;All phases|235|8"),
    Weapon: rows("Phase 1|5|0.5;Phase 2|15|0.5;Phase 3|25|1;Phase 4|45|1.5;Phase 5|60|2;Phase 6|120|3.5;All phases|250|9"),
    Talents: rows("1 to 2|0|0;2 to 3|5|0.5;3 to 4|10|0.5;4 to 5|15|0.5;5 to 6|20|1;6 to 7|25|1;7 to 8|40|1.5;8 to 9|70|2;9 to 10|95|3;1 to 10|280|10")
  }],
  Endgame: ["", {
    "Spiral Abyss": rows("Floor 1 to 8|20|0.5|Per floor;Floor 9 and 10|50|1|Per floor;Floor 11|70|1.5;Floor 12|90|2"),
    "Imaginarium Theater": rows("Act 1 to 6|25|0.5|Per act;Act 7 and 8|35|0.5|Per act;Act 9 and 10|40|1|Per act;Arcana|40|1|Per act"),
    "Stygian Onslaught": rows("Normal to Hard|95|3|Per difficulty;Normal to Hard set|280|5;Menacing to Fearless|190|4|Per difficulty;Menacing to Fearless set|350|6.5;Dire difficulty|300|5.5")
  }],
  Exploration: ["", {
    Regions: rows("Mondstadt;Liyue;Inazuma;Sumeru;Natlan;Snezhnaya")
  }],
  "Material Farming": ["", {
    "Local specialties": mats(null, "Wolfhook;Valberry;Cecilia;Windwheel Aster;Philanemo Mushroom;Jueyun Chili;Noctilucous Jade;Silk Flower;Glaze Lily;Qingxin;Violetgrass;Sakura Bloom;Naku Weed;Padisarah;Nilotpala Lotus"),
    "Enemy drops": mats(null, "Slime Condensate;Damaged Mask;Divining Scroll;Treasure Hoarder Insignia;Firm Arrowhead;Recruit’s Insignia"),
    "Ores and wood": mats(null, "Iron Chunk;White Iron Chunk;Crystal Chunk;Birch Wood;Pine Wood"),
    "Boss drops": mats(null, "Hurricane Seed;Lightning Prism;Basalt Pillar;Hoarfrost Core;Everflame Seed"),
    Fishing: mats(null, "Medaka;Betta;Pufferfish;Lunged Stickleback")
  }],
  "Pull Farming": ["", {
    Pulls: [{ n: "Per pull", p: null, u: null, tier: true }]
  }],
  Quests: ["", {
    Quests: rows("Archon quest;Story quest;World quest;Hangout event")
  }]
};
const ALL = Object.entries(DATA).flatMap(([cat, [, g]]) =>
  Object.entries(g).flatMap(([group, list]) => list.map(s => ({ ...s, cat, group }))));
ALL.forEach((s, i) => s.id = i);

const $ = id => document.getElementById(id);
let cur = "php", cat = "Maintenance", cart = [], timer;
try { cart = JSON.parse(localStorage.getItem("kuro-cart-4") || "[]").filter(i => ALL[i]); } catch {}

const money = (p, u) => cur === "php" ? "₱" + p : "$" + u;
const quote = s => (cur === "php" ? s.p : s.u) === null;
const price = s => s.tier ? (cart.includes(s.id) ? pullText(cart.filter(i => i === s.id).length) + " total" : "Ask for price") : quote(s) ? "Ask for price" : money(s.p, s.u);
const IMG = [
  "https://images6.alphacoders.com/117/thumb-1920-1173817.jpg",
  "https://images4.alphacoders.com/136/thumb-1920-1360814.png",
  "https://images8.alphacoders.com/136/thumb-1920-1360708.jpeg",
  "https://images4.alphacoders.com/129/thumb-1920-1297318.jpg",
  "https://images.alphacoders.com/111/thumb-1920-1112818.jpg",
  "https://images5.alphacoders.com/132/thumb-1920-1327658.jpeg",
  "https://images8.alphacoders.com/134/thumb-1920-1345025.png",
  "https://images7.alphacoders.com/112/thumb-1920-1129597.jpg",
  "https://images5.alphacoders.com/129/thumb-1920-1292433.jpg"
];
const card = s => {
  if (s.tier) return `<div class="card item pull"><h3>Pull farming</h3><small>Pulls 1 to 50 have one rate. Pull 51 and up have another.</small><input type="number" min="1" max="200" value="1" aria-label="Number of pulls"><input type="range" min="1" max="200" value="1" aria-label="Pull slider"><div>${[-10, -5, -1, 1, 5, 10].map(v => `<button class="pill" data-bump="${v}">${v > 0 ? "+" + v : v}</button>`).join(" ")}</div><b>${pullText(1)}</b><button class="pill" data-add="${s.id}">+ Add</button></div>`;
  const parts = (s.note && s.note.startsWith("Commissions") ? s.note : s.n).split(/, | \+ | and /);
  const inside = s.cat === "Maintenance" && parts.length > 1
    ? `<details><summary>What’s included?</summary><ul>${parts.map(p => `<li>${p}</li>`).join("")}</ul></details>` : "";
  return `<div class="card item"><h3>${s.n}</h3><small>${s.note || ""}</small><b>${price(s)}</b><input type="number" min="1" max="200" value="1" aria-label="Quantity of ${s.n}"><button class="pill" data-add="${s.id}">+ Add</button>${inside}</div>`;
};
const found = s => card({ ...s, note: `${s.cat}, ${s.group}${s.note ? ". " + s.note : ""}` });

document.querySelector("nav").innerHTML =
  `<a class="brand" href="#home">Kuro</a><details id="contact"><summary>Contact</summary><div class="menu-box"><small>Send your order to Kuro</small><a href="https://discord.gg/gak95WuyS8" target="_blank" rel="noopener"><i class="fa-brands fa-discord" aria-hidden="true"></i> Discord</a><a href="https://www.facebook.com/profile.php?id=61596406747009" target="_blank" rel="noopener"><i class="fa-brands fa-facebook" aria-hidden="true"></i> Facebook</a><a href="https://www.instagram.com/kuro.sleepy.ashe/" target="_blank" rel="noopener"><i class="fa-brands fa-instagram" aria-hidden="true"></i> Instagram</a></div></details><a href="#home">Home</a>` +
  Object.keys(DATA).map(k => `<a href="#${k}">${k}</a>`).join("") +
  `<span></span><a class="navbtn" href="#home" id="find"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Search</a><a class="navbtn" href="#cart"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Cart <b id="count"></b></a><label class="navbtn"><i class="fa-solid fa-globe" aria-hidden="true"></i><select id="cur" aria-label="Pricing country"><option value="php">Philippines (₱)</option><option value="usd">International ($)</option></select></label>`;
$("cats").innerHTML = Object.entries(DATA).map(([k, [text]], i) =>
  `<a class="card" href="#${k}" style="--i:${i};--img:url('${IMG[i]}')"><h3>${k}</h3>${text ? `<span>${text}</span>` : ""}<b>Explore services →</b></a>`).join("");

function render() {
  const [text, groups] = DATA[cat];
  $("title").textContent = cat;
  $("lead").textContent = text;
  const find = $("q2").value.trim().toLowerCase();
  const match = g => ALL.filter(s => s.cat === cat && s.group === g && `${g} ${s.n} ${s.note || ""}`.toLowerCase().includes(find));
  const names = Object.keys(groups).filter(g => match(g).length);
  $("gcount").textContent = `${names.length} service groups`;
  $("groups").innerHTML = `<div class="chips">${Object.keys(DATA).map(k => `<a class="chip${k === cat ? " sel" : ""}" href="#${k}">${k}</a>`).join("")}</div>` +
    names.map((g, i) => {
      const list = match(g);
      return `<div class="card panel" id="g${i}"><div class="cover" style="--img:url('${IMG[(Object.keys(DATA).indexOf(cat) + i) % IMG.length]}')"><h2>${g}</h2><span>${list.length} items</span></div><div class="items">${list.map(card).join("")}</div></div>`;
    }).join("") + (names.length ? "" : "<p>No match. Try a shorter word.</p>");
  const q = $("q").value.trim().toLowerCase();
  $("found").innerHTML = q ? ALL.filter(s => `${s.cat} ${s.group} ${s.n} ${s.note || ""}`.toLowerCase().includes(q)).map(found).join("") || "<p>No match. Try a shorter word.</p>" : "";
  renderCart();
}

const total = () => {
  const pulls = cart.filter(i => ALL[i].tier).length;
  const known = pulls && pullText(pulls) !== "Ask for price";
  const paid = cart.map(i => ALL[i]).filter(s => !quote(s));
  const rest = cart.length - paid.length - (known ? pulls : 0);
  return money(paid.reduce((t, s) => t + s.p, known ? pullCost(pulls) : 0), paid.reduce((t, s) => t + s.u, 0)) + (rest ? ` + ${rest} to be quoted` : "");
};

const count = id => cart.filter(i => i === id).length;

function renderCart() {
  $("count").textContent = cart.length;
  $("copy").textContent = "Copy order";
  $("copy").hidden = !cart.length;
  $("order").hidden = true;
  $("extras").hidden = !cart.length;
  $("copy").disabled = !$("agree").checked;
  $("items").innerHTML = cart.length
    ? [...new Set(cart)].map(id => `<div class="card line"><span>${ALL[id].n} × ${count(id)}<small>${ALL[id].cat}, ${ALL[id].group}</small></span><b>${price(ALL[id])}</b><button class="pill" data-del="${id}">Remove</button></div>`).join("") + `<h3>Estimated total: ${total()}</h3>`
    : `<p class="card">Your cart is empty. Pick a service first.</p>`;
  try { localStorage.setItem("kuro-cart-4", JSON.stringify(cart)); } catch {}
}

function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2000);
}

function route() {
  const hash = decodeURIComponent(location.hash.slice(1)) || "home";
  if (DATA[hash]) cat = hash;
  $("q2").value = "";
  const view = DATA[hash] ? "list" : $(hash) ? hash : "home";
  document.querySelectorAll("section").forEach(s => s.classList.toggle("on", s.id === view));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("sel", decodeURIComponent(a.hash) === "#" + hash && a.id !== "find"));
  render();
  scrollTo(0, 0);
}

addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.add !== undefined) {
    const qty = Math.min(200, Math.max(1, Math.floor(+b.closest(".item").querySelector("input").value) || 1));
    cart.push(...Array(qty).fill(+b.dataset.add));
    toast(`${qty} × ${ALL[b.dataset.add].n} added to cart`);
    renderCart();
  } else if (b.dataset.del !== undefined) {
    cart = cart.filter(id => id !== +b.dataset.del);
    renderCart();
  }
});

$("cur").onchange = () => {
  cur = $("cur").value;
  render();
};
addEventListener("click", e => {
  if (!e.target.closest("#contact summary")) $("contact").open = false;
});
$("q").oninput = render;
$("q2").oninput = render;
$("find").onclick = () => setTimeout(() => $("q").focus(), 100);
$("copy").onclick = async () => {
  const text = "Hi Kuro! I would like to order:\n" +
    [...new Set(cart)].map(i => `- ${ALL[i].cat}, ${ALL[i].group}: ${ALL[i].n} × ${count(i)} (${price(ALL[i])}${ALL[i].tier ? "" : " each"})`).join("\n") +
    `\nEstimated total: ${total()}` +
    ($("notes").value.trim() ? `\nNotes: ${$("notes").value.trim()}` : "");
  try {
    await navigator.clipboard.writeText(text);
    toast("Order copied");
  } catch {
    $("order").value = text;
    $("order").hidden = false;
    $("order").select();
  }
};
$("agree").onchange = renderCart;
$("clear").onclick = () => { cart = []; renderCart(); };
addEventListener("hashchange", route);
route();

function setPulls(box, value) {
  const n = Math.min(200, Math.max(1, Math.floor(value) || 1));
  box.querySelectorAll("input").forEach(i => i.value = n);
  box.querySelector("b").textContent = pullText(n);
}
addEventListener("input", e => {
  const box = e.target.closest(".pull");
  if (box && e.target.value) setPulls(box, +e.target.value);
});
addEventListener("click", e => {
  const b = e.target.closest("[data-bump]");
  if (b) setPulls(b.closest(".pull"), +b.closest(".pull").querySelector("input").value + +b.dataset.bump);
});
