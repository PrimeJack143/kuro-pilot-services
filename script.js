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
  "Miscellaneous": ["", {
    "Local Specialties": mats(1, "Wolfhook;Valberry;Cecilia;Windwheel Aster;Philanemo Mushroom;Jueyun Chili;Noctilucous Jade;Silk Flower;Glaze Lily;Qingxin;Starconch;Violetgrass;Small Lamp Grass;Calla Lily;Dandelion Seed;Cor Lapis;Onikabuto;Sakura Bloom;Crystal Marrow;Dendrobium;Naku Weed;Sea Ganoderma;Sango Pearl;Amakumo Fruit;Fluorescent Fungus;Rukkhashava Mushrooms;Padisarah;Nilotpala Lotus;Kalpalata Lotus;Henna Berry;Sand Grease Pupa;Mourning Flower;Trishiraite;Scarab;Beryl Conch;Romaritime Flower;Lumidouce Bell;Rainbow Rose;Lumitoile;Lakelight Lily;Subdetection Unit;Spring of the First Dewdrop;Clearwater Jade;Sprayfeather Gill;Brilliant Chrysanthemum;Quenepa Berry;Saurian Claw Succulent;Glowing Hornshroom;Withering Purpurbloom;Skysplit Gembloom;Dracolite;Portable Bearing;Frostlamp Flower;Moonfall Silver;Winter Icelea;Pine Amber;Teardrop of the Moon;Etherwing Moth"),
    "Enemy Drops": mats(1, "Slime Condensate;Damaged Mask;Divining Scroll;Treasure Hoarder Insignia;Firm Arrowhead;Recruit’s Insignia"),
    "Ores & Wood": mats(1, "Iron Chunk;White Iron Chunk;Crystal Chunk;Birch Wood;Pine Wood"),
    "Boss Drops": mats(1, "Hurricane Seed;Lightning Prism;Basalt Pillar;Hoarfrost Core;Everflame Seed"),
    "Fishing": [{"n":"The Catch","p":100,"u":null,"img":"https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Mori.png"},{"n":"The Catch — refinement material (1)","p":35,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Ako's_Sake_Vessel.webp"},{"n":"End of the Line","p":100,"u":null,"img":"https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Fin.png"},{"n":"End of the Line — refinement material (1)","p":35,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Original_Fish_Ointment.webp"},{"n":"Fleuve Cendre Ferryman","p":100,"u":null,"img":"https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Machination.png"},{"n":"Fleuve Cendre Ferryman — refinement material (1)","p":35,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Martens'_Omni-Fix.webp"},{"n":"Wilderness Rod","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Wilderness_Rod.webp"},{"n":"Wishmaker","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Wishmaker.webp"},{"n":"Scepter of the Snow Angler King","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Scepter_of_the_Snow_Angler_King.webp"},{"n":"Narukawa Ukai","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Narukawa_Ukai.webp"},{"n":"Windtangler","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Windtangler.webp"},{"n":"Serendipity","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Serendipity.webp"},{"n":"Wavepiercer","p":100,"u":null,"img":"https://keroes.pages.dev/assets/fishing/Item_Wavepiercer.webp"}]
  }],
  "Pull Farming": ["", {
    Pulls: [{ n: "Per pull", p: null, u: null, tier: true }]
  }],
  Quests: ["", {
    Quests: rows("Tribal Quest;Story quest;World quest;Hangout event"),
    "Archon quest": rows("Mondstadt;Liyue;Inazuma;Sumeru;Fontaine;Natlan;Nod-Krai;Snezhnaya")
  }]
};
const EXTRA = {"Local Specialties":[],"Enemy Drops":[["Aberrant Core of the Deep Shadow",1],["Accreted Fragment",1],["Accreted Growth",1],["Accreted Mass",1],["A Flower Yet to Bloom",1],["Agent's Sacrificial Knife",1],["Alien Life Core",1],["Artificed Dynamic Gear",1],["Axis of the Secret Source",1],["Bewildering Broadleaf",1],["Black Bronze Horn",1],["Black Crystal Horn",1],["Blazing Prismshell",1],["Broken Drive Shaft",1],["Chaos Axis",1],["Chaos Bolt",1],["Chaos Circuit",1],["Chaos Core",1],["Chaos Device",1],["Chaos Gear",1],["Chaos Module",1],["Chaos Oculus",1],["Chaos Storage",1],["Chasmlight Fin",1],["Chimeric Core",1],["Coiled Core of Life",1],["Cold-Cracked Shellshard",1],["Concealed Claw",1],["Concealed Talon",1],["Concealed Unguis",1],["Crystalline Cyst Dust",1],["Crystal Prism",1],["Damaged Prism",1],["Dark Statuette",1],["Dead Ley Line Branch",1],["Dead Ley Line Leaves",1],["Deathly Statuette",1],["Depleted Lunar Iron",1],["Desiccated Shell",1],["Dismal Prism",1],["Dormant Fungal Nucleus",1],["Drop of Tainted Water",1],["Energy Nectar",1],["Ethereal Crystal",1],["Ethereal Crystalscale Stone",1],["Ethereal Glimmershard",1],["Faded Flaming Hilt",1],["Faded Red Satin",1],["Famed Handguard",1],["Feathery Fin",1],["Forbidden Curse Scroll",1],["Foreign Synapse",1],["Fossilized Bone Shard",1],["Fractured Eye of the Deep Shadow",1],["Fractured Flaming Hilt",1],["Fractured Lunar Iron",1],["Fragile Bone Shard",1],["Frost-Etched Warrant",1],["Frostnight's Glimmer",1],["Frostnight's Glory",1],["Frostnight's Glow",1],["Fungal Spores",1],["Gloomy Statuette",1],["Glowing Remains",1],["Golden Raven Insignia",1],["Heart of the Secret Source",1],["Heavy Horn",1],["Hollow Root of Life",1],["Hooked Beak of the Deep Shadow",1],["Hunter's Sacrificial Knife",1],["Ignited Seed of Life",1],["Ignited Seeing Eye",1],["Ignited Stone",1],["Illusory Leafcoil",1],["Immaculate Warrant",1],["Inactivated Fungal Nucleus",1],["Inspector's Sacrificial Knife",1],["Jeweled Flaming Hilt",1],["Juvenile Fang",1],["Kageuchi Handguard",1],["Ley Line Sprout",1],["Lieutenant's Insignia",1],["Lightless Bone",1],["Locus of a Clear Will",1],["Luminescent Pollen",1],["Lunar Fin",1],["Marked Shell",1],["Mechanical Spur Gear",1],["Meshing Gear",1],["Mist Grass",1],["Mist Grass Pollen",1],["Mist Grass Wick",1],["Mistshroud Helmet",1],["Mistshroud Manifestation",1],["Mistshroud Plate",1],["Newborn Tainted Hydro Phantasm",1],["Old Handguard",1],["Old Operative's Pocket Watch",1],["Ominous Mask",1],["Operative's Constancy",1],["Operative's Standard Pocket Watch",1],["Polarizing Prism",1],["Precision Drive Shaft",1],["Prime Chimeric Nexus",1],["Radiant Exoskeleton",1],["Radiant Prism",1],["Refractive Bud",1],["Reinforced Drive Shaft",1],["Rich Red Brocade",1],["Rift Core",1],["Robust Fungal Nucleus",1],["Ruined Hilt",1],["Saurian-Crowned Warrior's Golden Whistle",1],["Scoop of Tainted Water",1],["Sealed Scroll",1],["Seasoned Fang",1],["Sentry's Wooden Whistle",1],["Sergeant's Insignia",1],["Shard of a Shattered Will",1],["Sharp Arrowhead",1],["Sheath of the Secret Source",1],["Shimmering Nectar",1],["Sigil of a Striding Will",1],["Silver Raven Insignia",1],["Slime Concentrate",1],["Slime Secretions",1],["Snowborn Heart of Ignorance",1],["Snowborn Heartshard",1],["Snowborn Mirrorheart",1],["Spectral Heart",1],["Spectral Husk",1],["Spectral Nucleus",1],["Splintered Hilt",1],["Sprout Node of Life",1],["Stained Mask",1],["Still-Smoldering Hilt",1],["Sturdy Bone Shard",1],["Sturdy Shell",1],["Symbiotic Chimeric Nucleus",1],["Tattered Warrant",1],["Transoceanic Chunk",1],["Transoceanic Pearl",1],["Treasured Flower",1],["Trimmed Red Silk",1],["Turbid Prism",1],["Tyrant's Fang",1],["Unblemished Lunar Iron",1],["Wanderer's Blooming Flower",1],["Warm Back-Shell",1],["Warrior's Metal Whistle",1],["Weathered Arrowhead",1],["Whopperflower Nectar",1],["Xenochromatic Crystal",1]],"Ores & Wood":[["Adhigama Wood",1],["Alder Wood",1],["Amethyst Lump",1],["Aralia Wood",1],["Ashen Aratiku Wood",1],["Ash Wood",1],["Athel Wood",1],["Bamboo Segment",1],["Bluebeech Wood",1],["Brightwood",1],["Condessence Crystal",1],["Cuihua Wood",1],["Cypress Wood",1],["Fir Wood",1],["Flammabomb Wood",1],["Fragrant Cedar Wood",1],["Hazelnut Wood",1],["Karmaphala Wood",1],["Larch Wood",1],["Linden Wood",1],["Magical Crystal Chunk",1],["Mallow Wood",1],["Maple Wood",1],["Mountain Date Wood",1],["Otogi Wood",1],["Peach Palm Wood",1],["Pedunculate Oak Wood",1],["Rainbowdrop Crystal",1],["Sandbearer Wood",1],["Silver Fir Wood",1],["Snow Poplar Wood",1],["Starsilver",1],["Torch Wood",1],["White Birch Wood",1],["White Chestnut Oak Wood",1],["Yumemiru Wood",1]],"Boss Drops":[["Dvalin's Plume",null],["Dvalin's Claw",null],["Dvalin's Sigh",null],["Tail of Boreas",null],["Ring of Boreas",null],["Spirit Locket of Boreas",null],["Cleansing Heart",1],["Tusk of Monoceros Caeli",null],["Shard of a Foul Legacy",null],["Shadow of the Warrior",null],["Juvenile Jade",1],["Dragon Lord's Crown",null],["Bloodjade Branch",null],["Gilded Scale",null],["Crystalline Bloom",1],["Marionette Core",1],["Perpetual Heart",1],["Smoldering Pearl",1],["Molten Moment",null],["Hellfire Butterfly",null],["Ashen Heart",null],["Dew of Repudiation",1],["Storm Beads",1],["Riftborn Regalia",1],["Dragonheir's False Fin",1],["Mudra of the Malefic General",null],["Tears of the Calamitous God",null],["The Meaning of Aeons",null],["Runic Fang",1],["Majestic Hooked Beak",1],["Thunderclap Fruitcore",1],["Perpetual Caliber",1],["Light Guiding Tetrahedron",1],["Quelled Creeper",1],["Puppet Strings",null],["Mirror of Mushin",null],["Daka's Bell",null],["Pseudo-Stamens",1],["Evergloom Ring",1],["Worldspan Fern",null],["Primordial Greenbloom",null],["Everamber",null],["Artificed Spare Clockwork Component — Coppelia",1],["Artificed Spare Clockwork Component — Coppelius",1],["Emperor's Resolution",1],["\"Tourbillon Device\"",1],["Fontemer Unihorn",1],["Lightless Silk String",null],["Lightless Eye of the Maelstrom",null],["Lightless Mass",null],["Water That Failed To Transcend",1],["Cloudseam Scale",1],["Fragment of a Golden Melody",1],["Fading Candle",null],["Silken Feather",null],["Denial and Judgment",null],["The Cornerstone of Stars and Flames",null],["Mark of the Binding Blessing",1],["Overripe Flamegranate",1],["Gold-Inscribed Secret Source Core",1],["Ensnaring Gaze",1],["Eroded Horn",null],["Eroded Sunfire",null],["Eroded Scale-Feather",null],["Talisman of the Enigmatic Land",1],["Sparkless Statue Core",1],["Ascended Sample: Knight",null],["Ascended Sample: Rook",null],["Ascended Sample: Queen",null]]};
const MAX = {"Hurricane Seed":50,"Lightning Prism":50,"Dvalin's Plume":3,"Dvalin's Claw":3,"Dvalin's Sigh":3,"Tail of Boreas":3,"Ring of Boreas":3,"Spirit Locket of Boreas":3,"Basalt Pillar":50,"Hoarfrost Core":50,"Everflame Seed":50,"Cleansing Heart":50,"Tusk of Monoceros Caeli":3,"Shard of a Foul Legacy":3,"Shadow of the Warrior":3,"Juvenile Jade":50,"Dragon Lord's Crown":3,"Bloodjade Branch":3,"Gilded Scale":3,"Crystalline Bloom":50,"Marionette Core":50,"Perpetual Heart":50,"Smoldering Pearl":50,"Molten Moment":3,"Hellfire Butterfly":3,"Ashen Heart":3,"Dew of Repudiation":50,"Storm Beads":50,"Riftborn Regalia":50,"Dragonheir's False Fin":50,"Mudra of the Malefic General":3,"Tears of the Calamitous God":3,"The Meaning of Aeons":3,"Runic Fang":50,"Majestic Hooked Beak":50,"Thunderclap Fruitcore":50,"Perpetual Caliber":50,"Light Guiding Tetrahedron":50,"Quelled Creeper":50,"Puppet Strings":3,"Mirror of Mushin":3,"Daka's Bell":3,"Pseudo-Stamens":50,"Evergloom Ring":50,"Worldspan Fern":3,"Primordial Greenbloom":3,"Everamber":3,"Artificed Spare Clockwork Component — Coppelia":50,"Artificed Spare Clockwork Component — Coppelius":50,"Emperor's Resolution":50,"\"Tourbillon Device\"":50,"Fontemer Unihorn":50,"Lightless Silk String":3,"Lightless Eye of the Maelstrom":3,"Lightless Mass":3,"Water That Failed To Transcend":50,"Cloudseam Scale":50,"Fragment of a Golden Melody":50,"Fading Candle":3,"Silken Feather":3,"Denial and Judgment":3,"The Cornerstone of Stars and Flames":3,"Mark of the Binding Blessing":50,"Overripe Flamegranate":50,"Gold-Inscribed Secret Source Core":50,"Ensnaring Gaze":50,"Eroded Horn":3,"Eroded Sunfire":3,"Eroded Scale-Feather":3,"Talisman of the Enigmatic Land":50,"Sparkless Statue Core":50,"Ascended Sample: Knight":3,"Ascended Sample: Rook":3,"Ascended Sample: Queen":3};
Object.entries(EXTRA).forEach(([g, list]) => DATA.Miscellaneous[1][g].push(...list.map(([n, p]) => ({ n, p, u: null }))));
const R5 = ["The Catch", "End of the Line", "Fleuve Cendre Ferryman"];
DATA.Miscellaneous[1].Fishing.push(...DATA.Miscellaneous[1].Fishing.filter(s => R5.includes(s.n)).map(s => ({ ...s, n: `${s.n} (R5)`, p: 240, hidden: true })));
const ALL = Object.entries(DATA).flatMap(([cat, [, g]]) =>
  Object.entries(g).flatMap(([group, list]) => list.map(s => ({ ...s, cat, group }))));
ALL.forEach((s, i) => s.id = i);

const $ = id => document.getElementById(id);
let cur = "php", cat = "Maintenance", cart = [], timer;
try { cart = JSON.parse(localStorage.getItem("kuro-cart-11") || "[]").filter(i => ALL[i]); } catch {}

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
const ICONS = {"wolfhook":"100021","valberry":"100022","cecilia":"100023","windwheel-aster":"100024","philanemo-mushroom":"100025","jueyun-chili":"100027","noctilucous-jade":"100028","silk-flower":"100029","glaze-lily":"100030","qingxin":"100031","violetgrass":"100034","sakura-bloom":"101202","naku-weed":"101205","padisarah":"101214","nilotpala-lotus":"101215","slime-condensate":"112002","damaged-mask":"112005","divining-scroll":"112008","treasure-hoarder-insignia":"112035","firm-arrowhead":"112011","recruit-s-insignia":"112032","iron-chunk":"101001","white-iron-chunk":"101002","crystal-chunk":"101003","birch-wood":"101301","pine-wood":"101303","hurricane-seed":"113001","lightning-prism":"113002","basalt-pillar":"113009","hoarfrost-core":"113010","everflame-seed":"113011","medaka":"131000","betta":"131007","pufferfish":"131019","lunged-stickleback":"131006","starconch":"100033","small-lamp-grass":"100055","calla-lily":"100056","dandelion-seed":"100057","cor-lapis":"100058","onikabuto":"101201","crystal-marrow":"101203","dendrobium":"101204","sea-ganoderma":"101206","sango-pearl":"101207","amakumo-fruit":"101208","fluorescent-fungus":"101209","rukkhashava-mushrooms":"101213","kalpalata-lotus":"101217","henna-berry":"101220","sand-grease-pupa":"101222","mourning-flower":"101223","trishiraite":"101224","scarab":"101225","beryl-conch":"101232","romaritime-flower":"101233","lumidouce-bell":"101235","rainbow-rose":"101236","lumitoile":"101237","lakelight-lily":"101238","subdetection-unit":"101239","spring-of-the-first-dewdrop":"101240","clearwater-jade":"101241","sprayfeather-gill":"101247","brilliant-chrysanthemum":"101248","quenepa-berry":"101249","saurian-claw-succulent":"101250","glowing-hornshroom":"101252","withering-purpurbloom":"101253","skysplit-gembloom":"101254","dracolite":"101255","portable-bearing":"101257","frostlamp-flower":"101261","moonfall-silver":"101263","winter-icelea":"101266","pine-amber":"101269","teardrop-of-the-moon":"101270","etherwing-moth":"101272","fairy-wormwood":"101273","flockingweed":"101276","frostfairy-flower":"101275","golden-fern":"101277","kristallfold":"101274","aberrant-core-of-the-deep-shadow":"112138","accreted-fragment":"112152","accreted-growth":"112154","accreted-mass":"112153","a-flower-yet-to-bloom":"112077","agent-s-sacrificial-knife":"112030","alien-life-core":"112091","artificed-dynamic-gear":"112085","axis-of-the-secret-source":"112113","bewildering-broadleaf":"112117","black-bronze-horn":"112015","black-crystal-horn":"112016","blazing-prismshell":"112121","broken-drive-shaft":"112122","chaos-axis":"112048","chaos-bolt":"112070","chaos-circuit":"112024","chaos-core":"112025","chaos-device":"112023","chaos-gear":"112047","chaos-module":"112069","chaos-oculus":"112049","chaos-storage":"112068","chasmlight-fin":"112097","chimeric-core":"112149","coiled-core-of-life":"112157","cold-cracked-shellshard":"112119","concealed-claw":"112056","concealed-talon":"112058","concealed-unguis":"112057","crystalline-cyst-dust":"112061","crystal-prism":"112051","damaged-prism":"112071","dark-statuette":"112018","dead-ley-line-branch":"112020","dead-ley-line-leaves":"112021","deathly-statuette":"112019","depleted-lunar-iron":"112144","desiccated-shell":"112074","dismal-prism":"112050","dormant-fungal-nucleus":"112063","drop-of-tainted-water":"112086","energy-nectar":"112040","ethereal-crystal":"112147","ethereal-crystalscale-stone":"112148","ethereal-glimmershard":"112146","faded-flaming-hilt":"112140","faded-red-satin":"112065","famed-handguard":"112046","feathery-fin":"112095","forbidden-curse-scroll":"112010","foreign-synapse":"112090","fossilized-bone-shard":"112043","fractured-eye-of-the-deep-shadow":"112137","fractured-flaming-hilt":"112141","fractured-lunar-iron":"112143","fragile-bone-shard":"112041","frost-etched-warrant":"112127","frostnight-s-glimmer":"112128","frostnight-s-glory":"112130","frostnight-s-glow":"112129","fungal-spores":"112059","gloomy-statuette":"112017","glowing-remains":"112132","golden-raven-insignia":"112037","heart-of-the-secret-source":"112115","heavy-horn":"112014","hollow-root-of-life":"112155","hooked-beak-of-the-deep-shadow":"112139","hunter-s-sacrificial-knife":"112029","ignited-seed-of-life":"112111","ignited-seeing-eye":"112112","ignited-stone":"112110","illusory-leafcoil":"112118","immaculate-warrant":"112126","inactivated-fungal-nucleus":"112062","inspector-s-sacrificial-knife":"112031","jeweled-flaming-hilt":"112142","juvenile-fang":"112101","kageuchi-handguard":"112045","ley-line-sprout":"112022","lieutenant-s-insignia":"112034","lightless-bone":"112131","locus-of-a-clear-will":"112108","luminescent-pollen":"112060","lunar-fin":"112096","marked-shell":"112076","mechanical-spur-gear":"112084","meshing-gear":"112083","mist-grass":"112027","mist-grass-pollen":"112026","mist-grass-wick":"112028","mistshroud-helmet":"112136","mistshroud-manifestation":"112134","mistshroud-plate":"112135","newborn-tainted-hydro-phantasm":"112088","old-handguard":"112044","old-operative-s-pocket-watch":"112092","ominous-mask":"112007","operative-s-constancy":"112094","operative-s-standard-pocket-watch":"112093","polarizing-prism":"112052","precision-drive-shaft":"112124","prime-chimeric-nexus":"112151","radiant-exoskeleton":"112133","radiant-prism":"112073","refractive-bud":"112116","reinforced-drive-shaft":"112123","rich-red-brocade":"112067","rift-core":"112089","robust-fungal-nucleus":"112064","ruined-hilt":"112098","saurian-crowned-warrior-s-golden-whistle":"112106","scoop-of-tainted-water":"112087","sealed-scroll":"112009","seasoned-fang":"112102","sentry-s-wooden-whistle":"112104","sergeant-s-insignia":"112033","shard-of-a-shattered-will":"112107","sharp-arrowhead":"112012","sheath-of-the-secret-source":"112114","shimmering-nectar":"112039","sigil-of-a-striding-will":"112109","silver-raven-insignia":"112036","slime-concentrate":"112004","slime-secretions":"112003","snowborn-heart-of-ignorance":"112160","snowborn-heartshard":"112158","snowborn-mirrorheart":"112159","spectral-heart":"112054","spectral-husk":"112053","spectral-nucleus":"112055","splintered-hilt":"112099","sprout-node-of-life":"112156","stained-mask":"112006","still-smoldering-hilt":"112100","sturdy-bone-shard":"112042","sturdy-shell":"112075","symbiotic-chimeric-nucleus":"112150","tattered-warrant":"112125","transoceanic-chunk":"112081","transoceanic-pearl":"112080","treasured-flower":"112078","trimmed-red-silk":"112066","turbid-prism":"112072","tyrant-s-fang":"112103","unblemished-lunar-iron":"112145","wanderer-s-blooming-flower":"112079","warm-back-shell":"112120","warrior-s-metal-whistle":"112105","weathered-arrowhead":"112013","whopperflower-nectar":"112038","xenochromatic-crystal":"112082","adhigama-wood":"101315","alder-wood":"101330","amethyst-lump":"101008","aralia-wood":"101311","ashen-aratiku-wood":"101324","ash-wood":"101320","athel-wood":"101317","bamboo-segment":"101305","bluebeech-wood":"101333","brightwood":"101313","condessence-crystal":"101009","cuihua-wood":"101302","cypress-wood":"101321","fir-wood":"101308","flammabomb-wood":"101325","fragrant-cedar-wood":"101307","hazelnut-wood":"101328","karmaphala-wood":"101314","larch-wood":"101334","linden-wood":"101319","magical-crystal-chunk":"101004","mallow-wood":"101318","maple-wood":"101310","mountain-date-wood":"101316","otogi-wood":"101312","peach-palm-wood":"101326","pedunculate-oak-wood":"101329","rainbowdrop-crystal":"101258","sandbearer-wood":"101304","silver-fir-wood":"101327","snow-poplar-wood":"101331","starsilver":"101006","torch-wood":"101322","white-birch-wood":"101332","white-chestnut-oak-wood":"101323","yumemiru-wood":"101309","artificed-spare-clockwork-component-coppelia":"113049","artificed-spare-clockwork-component-coppelius":"113050","ascended-sample-knight":"113073","ascended-sample-queen":"113075","ascended-sample-rook":"113074","ashen-heart":"113027","bloodjade-branch":"113018","cleansing-heart":"113012","cloudseam-scale":"113058","counterfeit-resin":"113087","crystalline-bloom":"113020","cyclic-military-kuuvahki-core":"113080","daka-s-bell":"113043","damaged-flint":"113097","denial-and-judgment":"113062","dew-of-repudiation":"113028","dragonheir-s-false-fin":"113031","dragon-lord-s-crown":"113017","dvalin-s-claw":"113004","dvalin-s-plume":"113003","dvalin-s-sigh":"113005","effulgent-illusion-s-armor":"113094","effulgent-illusion-s-crown":"113095","effulgent-illusion-s-essence":"113096","elixir-of-the-heretic":"113083","emperor-s-resolution":"113051","ensnaring-gaze":"113067","eroded-horn":"113068","eroded-scale-feather":"113070","eroded-sunfire":"113069","everamber":"113048","evergloom-ring":"113045","fading-candle":"113060","fontemer-unihorn":"113053","fragment-of-a-golden-melody":"113059","gilded-scale":"113019","gold-inscribed-secret-source-core":"113066","hellfire-butterfly":"113026","juvenile-jade":"113016","lightbearing-scale-feather":"113078","light-guiding-tetrahedron":"113039","lightless-eye-of-the-maelstrom":"113055","lightless-mass":"113056","lightless-silk-string":"113054","madman-s-restraint":"113082","majestic-hooked-beak":"113036","marionette-core":"113022","mark-of-the-binding-blessing":"113064","mask-of-the-virtuous-doctor":"113081","mirror-of-mushin":"113042","molten-moment":"113025","mudra-of-the-malefic-general":"113032","overripe-flamegranate":"113065","perpetual-caliber":"113038","perpetual-heart":"113023","plume-of-the-fallen-watcher":"113086","precision-kuuvahki-stamping-die":"113077","primordial-greenbloom":"113047","prismatic-severed-tail":"113085","profaned-sprout":"113089","pseudo-stamens":"113044","puppet-strings":"113041","quelled-creeper":"113040","radiant-antler":"113079","remnant-of-the-dreadwing":"113084","riftborn-regalia":"113030","ring-of-boreas":"113007","runic-fang":"113035","secret-source-airflow-accumulator":"113076","severed-tail-of-the-sky-roamer":"113091","shadow-of-the-warrior":"113015","shard-of-a-foul-legacy":"113014","shattered-stability-anchor":"113093","silken-feather":"113061","smoldering-pearl":"113024","sparkless-statue-core":"113072","spirit-locket-of-boreas":"113008","storm-beads":"113029","tail-of-boreas":"113006","talisman-of-the-enigmatic-land":"113071","tears-of-the-calamitous-god":"113033","the-cornerstone-of-stars-and-flames":"113063","the-meaning-of-aeons":"113034","thunderclap-fruitcore":"113037","-tourbillon-device-":"113052","tusk-of-monoceros-caeli":"113013","twisted-withered-branch":"113088","unscorched-blossom-branch":"113090","vagabond-s-cracked-armor":"113092","water-that-failed-to-transcend":"113057","worldspan-fern":"113046","abiding-angelfish":"131016","aizen-medaka":"131003","akai-maou":"131009","azuregaze-crystal-eye":"131051","bitter-pufferfish":"131020","blazing-axehead-fish":"131048","blazing-heartfeather-bass":"131031","brown-shirakodai":"131013","cerulean-doppeldrake":"131053","charcoal-snowfin":"131054","common-axehead-fish":"131046","cream-snowfin":"131055","crystalfish":"131005","dawncatcher":"131004","divda-ray":"131021","diving-rapidfighting-fish":"131039","dusk-sunfish":"131042","floral-rapidfighting-fish":"131038","formalo-ray":"131022","frosted-axehead-fish":"131047","frostpetal-starbloom-fish":"131058","glaze-medaka":"131001","golden-koi":"131011","greenwave-sunfish":"131041","halcyon-jade-axe-marlin":"131028","iridescent-starbloom-fish":"131059","jade-heartfeather-bass":"131037","lazurite-axe-marlin":"131027","magma-rapidfighting-fish":"131040","maintenance-mek-gold-leader":"131036","maintenance-mek-initial-configuration":"131032","maintenance-mek-platinum-collection":"131035","maintenance-mek-situation-controller":"131034","maintenance-mek-water-body-cleaner":"131033","moonlight-snowfin":"131056","neon-mauler-shark":"131050","nightgaze-crystal-eye":"131052","peach-of-the-deep-waves":"131024","phony-phlogiston-unihornfish":"131043","pseudoshark-unihornfish":"131044","purple-shirakodai":"131014","raimei-angelfish":"131017","rippling-heartfeather-bass":"131030","ruby-starbloom-fish":"131057","rusty-koi":"131012","sandstorm-angler":"131025","secret-source-scout-sweeper":"131045","snowstrider":"131010","streaming-axe-marlin":"131029","sunset-cloud-angler":"131026","sweet-flower-medaka":"131002","tea-colored-shirakodai":"131015","true-fruit-angler":"131023","veggie-mauler-shark":"131049","venomspine-fish":"131008"};
const icons = s => {
  const file = `UI_ItemIcon_${ICONS[slug(s.n)]}.png`;
  return s.img ? [s.img] : [
    ...(s.group === "Fishing" ? [`https://keroes.pages.dev/assets/fishing/Item_${s.n.replace(/ /g, "_")}.webp`] : []),
    `https://keroes.pages.dev/assets/material-icons/${file}`,
    `https://enka.network/ui/${file}`,
    `https://gi.yatta.moe/assets/UI/${file}`
  ];
};
function nextIcon(img) {
  const rest = img.dataset.next.split(" ").filter(Boolean);
  if (!rest.length) return img.remove();
  img.dataset.next = rest.slice(1).join(" ");
  img.src = rest[0];
}
const rank = s => {
  if (!R5.includes(s.n)) return "";
  const r5 = ALL.find(x => x.n === `${s.n} (R5)`);
  return `<select class="rank" aria-label="Refinement of ${s.n}"><option value="${s.id}">R1 · Obtain weapon</option><option value="${r5.id}">R5 · Weapon + refinements</option></select>`;
};
const AREA = {"Starfell Valley":2.5,"Brightcrown":2,"Windwail":1.5,"Galesong Hill":1.5,"Dragonspine":4,"Windrest Peak":2,"Temple of Space":5,"Lisha":1.5,"Sea of Clouds":2.5,"Qiongji Estuary":2.5,"Bishui Plains":2.5,"Minlin":3,"Chasm Surface":2.5,"Chasm Underground":3.5,"Chenyu Upper Valley":2.5,"Chenyu Southern Mountains":2.5,"Chenyu Mt. Laixin":1,"Narukami":3,"Kannazuka":2.5,"Yashiori":2,"Seirai":2.5,"Watatsumi":2.5,"Tsurumi":3,"Enkanomiya":5,"Lost Nursery":null,"Vanarana":1,"Lokapala Jungle":2,"Ashavan Realm":3.5,"Avidya Forest":2,"Ardravi Valley":2,"Vissudha Field":2,"Hypostyle Desert":3,"Land of Lower Setekh":2.5,"Land of Upper Setekh":2,"Hadramaveth":5.5,"Gavireh Lajavard":2.5,"Realm of Farakhkert":2.5,"Belleau Region":1.5,"Beryl Region":2,"Court of Fontaine":3,"Liffey Region":2,"Fontaine Research Institute Region":2.5,"Erinnyes Forest":2,"Morte Region":2.5,"Nostoi Region":1,"Sea of Bygone Eras":3.5,"Coatepec Mountain":2.5,"Basin of Unnumbered Flames":2,"Tequemecan Valley":2.5,"Toyac Springs":2,"Quahuacan Cliff":1.5,"Tezcatepetonco Range":2,"Ochkanatlan":3,"Atocpan":3,"Ancient Sacred Mountain":3,"Easybreeze Holiday Resort":4,"Hiisi Island":2.5,"Paha Isle":2.5,"Lempo Isle":4,"Voidsea Outlook":2.5,"Wavechaser Plain":2.5,"Ashveil Peak":2.5,"Volkodka Tundra":3,"Everfrozen Earth":3.5,"Fellfrost Peak":3.5,"Flamefeather Valley":2.5,"White Birch Snowgrave":2.5,"Novokitezhgrad":3.5,"Wingspan Peak":4};
const card = s => {
  if (s.group === "Archon quest") return `<div class="card item area"><div class="pic" style="--img:url('${IMG[s.id % IMG.length]}')"></div><h3>${s.n}</h3><b>${price(s)}</b><input type="hidden" value="1"><button class="pill" data-add="${s.id}">Add to cart +</button></div>`;
  if (s.cat === "Exploration") return `<div class="card item area"><div class="pic" style="--img:url('${IMG[s.id % IMG.length]}')"></div><h3>${s.n}</h3><b>${price(s)}</b>${cur === "php" && AREA[s.n] ? `<small>By area (0–80%): ₱${AREA[s.n]}</small>` : ""}<input type="hidden" value="1"><button class="pill" data-add="${s.id}">Add to cart +</button><details><summary>What’s included?</summary><p>Exploration of this area. High exploration (81%+): x20 price. Ask Kuro to confirm.</p></details></div>`;
  if (s.tier) return `<div class="card item pull"><h3>Pull farming</h3><small>₱25 per pull.</small><input type="number" min="1" max="200" value="1" aria-label="Number of pulls"><input type="range" min="1" max="200" value="1" aria-label="Pull slider"><div>${[-10, -5, -1, 1, 5, 10].map(v => `<button class="pill" data-bump="${v}">${v > 0 ? "+" + v : v}</button>`).join(" ")}</div><b>${pullText(1)}</b><button class="pill" data-add="${s.id}">+ Add</button></div>`;
  const parts = (s.note && s.note.startsWith("Commissions") ? s.note : s.n).split(/, | \+ | and /);
  const inside = s.cat === "Maintenance" && parts.length > 1
    ? `<details><summary>What’s included?</summary><ul>${parts.map(p => `<li>${p}</li>`).join("")}</ul></details>` : "";
  return `<div class="card item">${s.cat === "Miscellaneous" ? `<img src="${icons(s)[0]}" data-next="${icons(s).slice(1).join(' ')}" width="64" height="64" loading="lazy" alt="" onerror="nextIcon(this)">` : ""}<h3>${s.n}</h3><small>${s.note || ""}</small>${rank(s)}<b>${price(s)}${s.cat === "Miscellaneous" && s.group !== "Fishing" && !quote(s) ? " / pc" : ""}</b>${s.cat === "Miscellaneous" ? `<small>Max ${MAX[s.n] || (s.group === "Fishing" ? 1 : 168)}</small>` : ""}<input type="number" min="1" max="${s.cat === "Miscellaneous" ? MAX[s.n] || (s.group === "Fishing" ? 1 : 168) : 200}" value="1" aria-label="Quantity of ${s.n}"><button class="pill" data-add="${s.id}">+ Add</button>${inside}</div>`;
};
const found = s => card({ ...s, note: `${s.cat}, ${s.group}${s.note ? ". " + s.note : ""}` });

document.querySelector("nav").innerHTML =
  `<a class="brand" href="#home">Kuro</a><button id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button><details id="contact"><summary>Contact</summary><div class="menu-box"><small>Send your order to Kuro</small><a href="https://discord.gg/gak95WuyS8" target="_blank" rel="noopener"><i class="fa-brands fa-discord" aria-hidden="true"></i> Discord</a><a href="https://www.facebook.com/profile.php?id=61596406747009" target="_blank" rel="noopener"><i class="fa-brands fa-facebook" aria-hidden="true"></i> Facebook</a><a href="https://www.instagram.com/kuro.sleepy.ashe/" target="_blank" rel="noopener"><i class="fa-brands fa-instagram" aria-hidden="true"></i> Instagram</a></div></details><a href="#home">Home</a>` +
  Object.keys(DATA).map(k => `<a href="#${k}">${k}</a>`).join("") +
  `<span></span><a class="navbtn" href="#home" id="find"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Search</a><a class="navbtn" href="#cart"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Cart <b id="count"></b></a><label class="navbtn"><i class="fa-solid fa-globe" aria-hidden="true"></i><select id="cur" aria-label="Pricing country"><option value="php">Philippines (₱)</option><option value="usd">International ($)</option></select></label>`;
$("cats").innerHTML = Object.entries(DATA).map(([k, [text]], i) =>
  `<a class="card" href="#${k}" style="--i:${i};--img:url('${IMG[i]}')"><h3>${k}</h3>${text ? `<span>${text}</span>` : ""}<b>Explore services →</b></a>`).join("");

function render() {
  const [text, groups] = DATA[cat];
  $("title").textContent = cat;
  $("lead").textContent = text;
  const find = $("q2").value.trim().toLowerCase();
  const match = g => ALL.filter(s => !s.hidden && s.cat === cat && s.group === g && `${g} ${s.n} ${s.note || ""}`.toLowerCase().includes(find));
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
      if (g === "Archon quest") return `<details class="card panel"${find ? " open" : ""}><summary class="cover" style="--img:url('${IMG[1]}')"><h2>${g}</h2><span>Tap to open</span></summary><div class="items two">${list.map(card).join("")}</div></details>`;
      return `<div class="card panel" id="g${i}"><div class="cover" style="--img:url('${IMG[(Object.keys(DATA).indexOf(cat) + i) % IMG.length]}')"><h2>${g}</h2><span>${list.length} items</span></div>${cat === "Miscellaneous" ? `<input class="gsearch" type="search" placeholder="Search ${g}" aria-label="Search ${g}">` : ""}<div class="items${cat === "Miscellaneous" ? " row" : ""}">${list.map(card).join("")}</div></div>`;
    }).join("") + (names.length ? "" : "<p>No match. Try a shorter word.</p>");
  const q = $("q").value.trim().toLowerCase();
  $("found").innerHTML = q ? ALL.filter(s => !s.hidden && `${s.cat} ${s.group} ${s.n} ${s.note || ""}`.toLowerCase().includes(q)).map(found).join("") || "<p>No match. Try a shorter word.</p>" : "";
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
  try { localStorage.setItem("kuro-cart-11", JSON.stringify(cart)); } catch {}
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
    const input = b.closest(".item").querySelector("input");
    const qty = Math.min(+input.max || 200, Math.max(1, Math.floor(+input.value) || 1));
    const id = +(b.closest(".item").querySelector("select.rank")?.value ?? b.dataset.add);
    cart.push(...Array(qty).fill(id));
    toast(`${qty} × ${ALL[id].n} added to cart`);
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
addEventListener("change", e => {
  if (e.target.matches("select.rank")) e.target.closest(".item").querySelector("b").textContent = price(ALL[e.target.value]);
});
addEventListener("input", e => {
  if (!e.target.matches(".gsearch")) return;
  const word = e.target.value.trim().toLowerCase();
  const row = e.target.nextElementSibling;
  row.querySelectorAll(".item").forEach(c => c.hidden = !c.querySelector("h3").textContent.toLowerCase().includes(word));
  row.scrollLeft = 0;
});
const setMenu = open => {
  document.querySelector("nav").classList.toggle("open", open);
  $("burger").setAttribute("aria-expanded", open);
};
$("burger").onclick = () => setMenu($("burger").getAttribute("aria-expanded") !== "true");
addEventListener("click", e => {
  if (!e.target.closest("nav") || e.target.closest("nav a")) setMenu(false);
});
addEventListener("keydown", e => {
  if (e.key === "Escape") setMenu(false);
});
