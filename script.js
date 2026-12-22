const rows = s => s.split(";").map(r => r.split("|")).map(([n, p, u, note]) => ({ n, p: p ? +p : null, u: u ? +u : null, note }));
const mats = (p, names) => names.split(";").map(n => ({ n, p, u: null }));
const PULL = { first: 25, after: 25 };
const pullCost = n => Math.min(n, 50) * PULL.first + Math.max(0, n - 50) * PULL.after;
const pullText = n => cur === "php" && PULL.first !== null && PULL.after !== null ? "₱" + pullCost(n) : "Ask for price";
const DATA = {
  Maintenance: ["", {
    Daily: rows("Commissions|15|0.5;Resin burn|15|0.5;Commissions + resin burn|20"),
    Weekly: rows("Commissions|80|2;Resin burn|80|2;Commissions + resin burn|110;Weekly BP task|50;Commissions + resin burn + BP task|150"),
    Monthly: rows("Commissions|270;Resin burn|270;Commissions + resin burn|350;Commissions + resin burn + BP task|450;Commissions + resin burn + Abyss + Theater + Stygian|800;Commissions + resin burn + major events + minor events|800;Commissions + resin burn + Abyss + Theater + Stygian + major events + minor events|1000"),
    Patch: rows("Commissions|375;Resin burn|375;Commissions + resin burn|500;Commissions + resin burn + BP task|600;Commissions + resin burn + Abyss + Theater + Stygian|1000;Commissions + resin burn + major events + minor events|1000;Commissions + resin burn + Abyss + Theater + Stygian + major events + minor events|1200")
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
    "Mondstadt": rows("Starfell Valley|200;Brightcrown|150;Windwail|125;Galesong Hill|90;Dragonspine|350;Windrest Peak|150;Temple of Space|400"),
    "Liyue": rows("Lisha|120;Sea of Clouds|185;Qiongji Estuary|200;Bishui Plains|225;Minlin|285;Chasm Surface|200;Chasm Underground|300;Chenyu Upper Valley|225;Chenyu Southern Mountains|235;Chenyu Mt. Laixin|65"),
    "Inazuma": rows("Narukami|225;Kannazuka|180;Yashiori|150;Seirai|175;Watatsumi|170;Tsurumi|250;Enkanomiya|450"),
    "Sumeru Forest": rows("Lost Nursery|30;Vanarana|75;Lokapala Jungle|150;Ashavan Realm|300;Avidya Forest|165;Ardravi Valley|180;Vissudha Field|145"),
    "Sumeru Desert": rows("Hypostyle Desert|250;Land of Lower Setekh|185;Land of Upper Setekh|135;Hadramaveth|500;Gavireh Lajavard|215;Realm of Farakhkert|200"),
    "Fontaine": rows("Belleau Region|120;Beryl Region|185;Court of Fontaine|275;Liffey Region|175;Fontaine Research Institute Region|230;Erinnyes Forest|180;Morte Region|200;Nostoi Region|90;Sea of Bygone Eras|300"),
    "Natlan": rows("Coatepec Mountain|235;Basin of Unnumbered Flames|165;Tequemecan Valley|225;Toyac Springs|170;Quahuacan Cliff|125;Tezcatepetonco Range|150;Ochkanatlan|280;Atocpan|250;Ancient Sacred Mountain|285;Easybreeze Holiday Resort|350"),
    "Nod-Krai": rows("Hiisi Island|200;Paha Isle|225;Lempo Isle|350;Voidsea Outlook|225;Wavechaser Plain|240;Ashveil Peak|195"),
    "Snezhnaya": rows("Volkodka Tundra|255;Everfrozen Earth|315;Fellfrost Peak|325;Flamefeather Valley|200;White Birch Snowgrave|225;Novokitezhgrad|345;Wingspan Peak|395")
  }],
  "Material Farming": ["", {
    "Local specialties": mats(1, "Wolfhook;Valberry;Cecilia;Windwheel Aster;Philanemo Mushroom;Jueyun Chili;Noctilucous Jade;Silk Flower;Glaze Lily;Qingxin;Starconch;Violetgrass;Small Lamp Grass;Calla Lily;Dandelion Seed;Cor Lapis;Onikabuto;Sakura Bloom;Crystal Marrow;Dendrobium;Naku Weed;Sea Ganoderma;Sango Pearl;Amakumo Fruit;Fluorescent Fungus;Rukkhashava Mushrooms;Padisarah;Nilotpala Lotus;Kalpalata Lotus;Henna Berry;Sand Grease Pupa;Mourning Flower;Trishiraite;Scarab;Beryl Conch;Romaritime Flower;Lumidouce Bell;Rainbow Rose;Lumitoile;Lakelight Lily;Subdetection Unit;Spring of the First Dewdrop;Clearwater Jade;Sprayfeather Gill;Brilliant Chrysanthemum;Quenepa Berry;Saurian Claw Succulent;Glowing Hornshroom;Withering Purpurbloom;Skysplit Gembloom;Dracolite;Portable Bearing;Frostlamp Flower;Moonfall Silver;Winter Icelea;Pine Amber;Teardrop of the Moon;Etherwing Moth"),
    "Enemy drops": mats(1, "Slime Condensate;Damaged Mask;Divining Scroll;Treasure Hoarder Insignia;Firm Arrowhead;Recruit’s Insignia"),
    "Ores and wood": mats(1, "Iron Chunk;White Iron Chunk;Crystal Chunk;Birch Wood;Pine Wood"),
    "Boss drops": mats(1, "Hurricane Seed;Lightning Prism;Basalt Pillar;Hoarfrost Core;Everflame Seed"),
    Fishing: mats(1, "Medaka;Betta;Pufferfish;Lunged Stickleback")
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
try { cart = JSON.parse(localStorage.getItem("kuro-cart-7") || "[]").filter(i => ALL[i]); } catch {}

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
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const ICONS = {"wolfhook":"100021","valberry":"100022","cecilia":"100023","windwheel-aster":"100024","philanemo-mushroom":"100025","jueyun-chili":"100027","noctilucous-jade":"100028","silk-flower":"100029","glaze-lily":"100030","qingxin":"100031","violetgrass":"100034","sakura-bloom":"101202","naku-weed":"101205","padisarah":"101214","nilotpala-lotus":"101215","slime-condensate":"112002","damaged-mask":"112005","divining-scroll":"112008","treasure-hoarder-insignia":"112035","firm-arrowhead":"112011","recruit-s-insignia":"112032","iron-chunk":"101001","white-iron-chunk":"101002","crystal-chunk":"101003","birch-wood":"101301","pine-wood":"101303","hurricane-seed":"113001","lightning-prism":"113002","basalt-pillar":"113009","hoarfrost-core":"113010","everflame-seed":"113011","medaka":"131000","betta":"131007","pufferfish":"131019","lunged-stickleback":"131006","starconch":"100033","small-lamp-grass":"100055","calla-lily":"100056","dandelion-seed":"100057","cor-lapis":"100058","onikabuto":"101201","crystal-marrow":"101203","dendrobium":"101204","sea-ganoderma":"101206","sango-pearl":"101207","amakumo-fruit":"101208","fluorescent-fungus":"101209","rukkhashava-mushrooms":"101213","kalpalata-lotus":"101217","henna-berry":"101220","sand-grease-pupa":"101222","mourning-flower":"101223","trishiraite":"101224","scarab":"101225","beryl-conch":"101232","romaritime-flower":"101233","lumidouce-bell":"101235","rainbow-rose":"101236","lumitoile":"101237","lakelight-lily":"101238","subdetection-unit":"101239","spring-of-the-first-dewdrop":"101240","clearwater-jade":"101241","sprayfeather-gill":"101247","brilliant-chrysanthemum":"101248","quenepa-berry":"101249","saurian-claw-succulent":"101250","glowing-hornshroom":"101252","withering-purpurbloom":"101253","skysplit-gembloom":"101254","dracolite":"101255","portable-bearing":"101257","frostlamp-flower":"101261","moonfall-silver":"101263","winter-icelea":"101266","pine-amber":"101269","teardrop-of-the-moon":"101270","etherwing-moth":"101272"};
const card = s => {
  if (s.cat === "Exploration") return `<div class="card item area"><div class="pic" style="--img:url('${IMG[s.id % IMG.length]}')"></div><h3>${s.n}</h3><b>${price(s)}</b><input type="hidden" value="1"><button class="pill" data-add="${s.id}">Add to cart +</button><details><summary>What’s included?</summary><p>Exploration of this area. Accounts already explored past 80% may be priced differently, so ask Kuro.</p></details></div>`;
  if (s.tier) return `<div class="card item pull"><h3>Pull farming</h3><small>₱25 per pull.</small><input type="number" min="1" max="200" value="1" aria-label="Number of pulls"><input type="range" min="1" max="200" value="1" aria-label="Pull slider"><div>${[-10, -5, -1, 1, 5, 10].map(v => `<button class="pill" data-bump="${v}">${v > 0 ? "+" + v : v}</button>`).join(" ")}</div><b>${pullText(1)}</b><button class="pill" data-add="${s.id}">+ Add</button></div>`;
  const parts = (s.note && s.note.startsWith("Commissions") ? s.note : s.n).split(/, | \+ | and /);
  const inside = s.cat === "Maintenance" && parts.length > 1
    ? `<details><summary>What’s included?</summary><ul>${parts.map(p => `<li>${p}</li>`).join("")}</ul></details>` : "";
  return `<div class="card item">${s.cat === "Material Farming" ? `<img src="https://keroes.pages.dev/assets/material-icons/UI_ItemIcon_${ICONS[slug(s.n)]}.png" width="64" height="64" loading="lazy" alt="" onerror="this.remove()">` : ""}<h3>${s.n}</h3><small>${s.note || ""}</small><b>${price(s)}${s.cat === "Material Farming" ? " / pc" : ""}</b>${s.cat === "Material Farming" ? "<small>Max 168</small>" : ""}<input type="number" min="1" max="${s.cat === "Material Farming" ? 168 : 200}" value="1" aria-label="Quantity of ${s.n}"><button class="pill" data-add="${s.id}">+ Add</button>${inside}</div>`;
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
      if (cat === "Exploration") {
        const all = ALL.filter(x => x.cat === cat && x.group === g);
        const sum = all.some(quote) ? "Ask for price" : money(all.reduce((t, x) => t + x.p, 0), all.reduce((t, x) => t + x.u, 0));
        return `<details class="card panel"${find ? " open" : ""}><summary class="cover" style="--img:url('${IMG[i % IMG.length]}')"><h2>${g}</h2><span>Tap to open</span></summary><div class="items">${list.map(card).join("")}</div><div class="card bundle"><h3>${g} bundle, all areas</h3><b>${sum}</b> <button class="pill" data-bundle="${all.map(x => x.id)}">Add bundle +</button></div></details>`;
      }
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
  try { localStorage.setItem("kuro-cart-7", JSON.stringify(cart)); } catch {}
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
  } else if (b.dataset.bundle) {
    b.dataset.bundle.split(",").forEach(id => { if (!cart.includes(+id)) cart.push(+id); });
    toast("Bundle added to cart");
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
