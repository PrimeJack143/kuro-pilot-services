:root{--coral:#ff7373;--brick:#d06052;--blue:#4d7cff;--sky:#97d8ff;--pale:#d2efff;--ink:#2456a6}
*{box-sizing:border-box}
body{margin:0;font:18px/1.5 "Patrick Hand",cursive;color:var(--ink);background:#fff}
body::before{content:"";position:fixed;inset:0;z-index:-1;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27240%27%20height%3D%27240%27%20fill%3D%27none%27%20stroke%3D%27%23fff%27%20stroke-opacity%3D%27.4%27%20stroke-width%3D%274%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2740%27%20cy%3D%2745%27%20r%3D%2717%27/%3E%3Cpath%20d%3D%27M100%2020l30%208-22%2024zM165%2045l14-18%208%2020%2014-18%208%2020M25%20120q12-20%2022%200t22%200t22%200M135%2095l12%2045M155%2092l12%2045M205%20100l-22%2028h30zM30%20185l25-12-5%2025%2025-12M115%20180q20%208%204%2020t4%2022M160%20185l40%2025%27/%3E%3Ccircle%20cx%3D%27215%27%20cy%3D%27175%27%20r%3D%277%27/%3E%3Ccircle%20cx%3D%27100%27%20cy%3D%27135%27%20r%3D%275%27/%3E%3Ccircle%20cx%3D%2775%27%20cy%3D%27225%27%20r%3D%276%27/%3E%3C/svg%3E"),linear-gradient(90deg,var(--brick) 22%,#fff 47%,var(--blue) 80%)}
h1,h2,h3{font-family:Pacifico,cursive;font-weight:400;margin:.2em 0;line-height:1.5}
h1,h2{background:linear-gradient(90deg,var(--brick),var(--blue));-webkit-background-clip:text;background-clip:text;color:transparent}
h1{font-size:clamp(40px,11vw,84px)}
a{color:inherit;text-decoration:none}
nav{position:sticky;top:0;z-index:5;display:flex;gap:6px;align-items:center;padding:10px 14px;overflow-x:auto;background:#fffe;border-bottom:3px dashed var(--coral);white-space:nowrap}
nav span{flex:1}
nav a{padding:5px 12px;border-radius:99px;transition:.25s}
nav a.sel,nav a:hover{background:var(--pale)}
.brand{font:22px Pacifico,cursive;color:var(--brick)}
.frame{width:min(96%,1600px);margin:28px auto;padding:clamp(10px,3vw,40px);border:3px solid #fff;border-radius:28px;background:linear-gradient(90deg,var(--brick) 15%,#fff 50%,var(--blue) 85%);box-shadow:0 8px 30px #0003}
main,footer{background:#fff;border:3px dashed var(--coral);border-radius:22px;padding:clamp(14px,3vw,28px)}
footer{margin-top:12px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
section{display:none}
section.on{display:block;animation:in .5s ease both}
.hero{text-align:center;padding:0;border:3px solid #fff;border-radius:18px;background:var(--pale);box-shadow:0 4px 16px #0002}
.hero img{display:block;width:100%;height:auto;border-radius:15px}
.stripes{margin:28px 0;padding:18px;text-align:center;border-radius:14px;background:repeating-linear-gradient(135deg,#fff 0 12px,var(--pale) 12px 24px)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:16px;margin:12px 0 24px}
.big{grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))}
.card{display:block;padding:18px;border:2px solid var(--sky);border-radius:18px;background:#fff;box-shadow:5px 5px 0 var(--pale);text-align:left;transition:transform .3s cubic-bezier(.34,1.56,.64,1),border-color .3s}
.grid .card{animation:in .5s ease backwards;animation-delay:calc(var(--i,0)*60ms)}
a.card:hover,.grid .card:hover{translate:0 -5px;border-color:var(--coral)}
a.card:active{transform:scale(.96)}
.big .card{min-height:170px;background:linear-gradient(135deg,#ffd6d6,var(--pale))}
.big h3{font-size:30px}
.card small{display:block;opacity:.75}
.card p b,.line b{font-size:22px;color:var(--brick)}
.grid .card p{display:flex;justify-content:space-between;align-items:center;margin:14px 0 0;gap:8px}
.line{display:flex;gap:12px;align-items:center;margin-bottom:10px}
.line span{flex:1}
.pill{font:17px Pacifico,cursive;color:#fff;border:2px solid #fff;border-radius:99px;padding:5px 18px;cursor:pointer;background:linear-gradient(var(--coral),#f44);box-shadow:0 3px 0 #7a2020;transition:transform .15s,filter .2s}
.pill:hover{filter:brightness(1.1)}
.pill:active{transform:translateY(3px);box-shadow:none}
.pill[hidden]{display:none}
footer .pill:nth-child(even){background:linear-gradient(var(--sky),var(--blue))}
#q,#order{width:100%;font:inherit;padding:10px 18px;border:2px solid var(--blue);border-radius:18px;transition:box-shadow .25s}
#q:focus{outline:0;box-shadow:0 0 0 5px var(--sky)}
#order{margin-top:14px}
#toast{position:fixed;left:50%;bottom:24px;translate:-50% 0;width:max-content;max-width:90%;padding:10px 22px;border-radius:99px;background:var(--blue);color:#fff;opacity:0;pointer-events:none;transform:translateY(20px);transition:.35s}
#toast.show{opacity:1;transform:none}
:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
@keyframes in{from{opacity:0;transform:translateY(18px)}}
nav a:not(.brand),.grid.three .card,#q{font-family:"Sansita Swashed",cursive}
#notes{width:100%;font:inherit;padding:10px 18px;border:2px solid var(--blue);border-radius:18px}
#extras{margin-bottom:14px}
#copy:disabled{opacity:.5;cursor:not-allowed}
.items{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:12px;margin-top:12px;align-items:start}
.item{display:flex;flex-direction:column;gap:8px;text-align:center;padding:14px}
.item h3{font-size:18px}
.item b{font-size:22px;color:var(--brick)}
.item input{width:80px;margin:auto;font:inherit;text-align:center;border:2px solid var(--sky);border-radius:10px}
.item ul{text-align:left;margin:6px 0;padding-left:20px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}
.panel{margin-bottom:20px;scroll-margin-top:70px}
.cover{display:flex;justify-content:space-between;align-items:center;padding:20px;border-radius:12px;background:linear-gradient(90deg,#fffe,#fff6),var(--img) center/cover,var(--pale)}
.big{grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr))}
.big .card{display:flex;flex-direction:column;justify-content:flex-end;min-height:260px;color:#fff;background:linear-gradient(#0001,#000c),var(--img) center/cover,var(--ink)}
.big h3{color:#fff}
.stripes:has(#q){background:linear-gradient(#fffc,#fffc),url("https://images.alphacoders.com/111/thumb-1920-1112818.jpg") center/cover,var(--pale)}
.intro{padding:28px}
.ticks{display:flex;flex-wrap:wrap;gap:10px}
.ticks span,.chip{padding:5px 14px;border:2px solid var(--sky);border-radius:99px;background:#fff}
.chip:hover,.chip.sel{background:var(--pale);border-color:var(--blue)}
.bar{display:flex;gap:12px;align-items:center;margin-top:16px}
#q2{flex:1;min-width:0;font:inherit;padding:10px 18px;border:2px solid var(--blue);border-radius:18px}
nav{flex-wrap:wrap;overflow:visible}
#contact{position:relative}
#contact summary{cursor:pointer;padding:5px 8px}
.menu-box{position:absolute;top:100%;left:0;display:flex;flex-direction:column;gap:4px;min-width:220px;padding:12px;background:#fff;border:2px solid var(--sky);border-radius:16px;box-shadow:0 6px 18px #0003}
.navbtn{display:flex;gap:6px;align-items:center;border:2px solid var(--sky);border-radius:12px;background:#fff}
label.navbtn{padding:5px 12px}
#count{min-width:22px;border-radius:99px;background:var(--coral);color:#fff;text-align:center;font-size:14px}
#cur{border:0;background:none;font:inherit;color:inherit}
.panel{scroll-margin-top:130px}
body,h1,h2,h3,.pill,nav .brand,input,textarea,select,button{font-family:"Sansita Swashed",cursive}
#lead:empty{display:none}
.intro{padding:16px 20px}
.ticks{margin:8px 0 0}
.items{display:flex;flex-wrap:wrap;align-items:stretch}
.item{flex:1 1 170px}
.item b{margin-top:auto}
.vouch{text-align:center}
.vouch img{display:block;width:100%;height:260px;object-fit:contain;margin-bottom:10px}
.big{grid-template-columns:repeat(2,1fr)}
.big .card:last-child:nth-child(odd){grid-column:1/-1}
@media (max-width:700px){.big{grid-template-columns:1fr}}
.note{text-align:center;opacity:.8}
.pull input[type=range]{width:100%}
.item img{width:72px;height:72px;margin:auto;object-fit:contain}
.area{flex-basis:340px}
.pic{height:150px;border-radius:12px;background:var(--img) center/cover,var(--pale)}
summary.cover{cursor:pointer;list-style:none}
.bundle{margin-top:14px;text-align:center}
.item img{width:64px;height:64px;flex:none}
.items.row{flex-wrap:nowrap;overflow-x:auto;padding-bottom:12px}
.items.row .item{flex:0 0 180px}
.rank{font:inherit;font-size:14px;width:100%;border:2px solid var(--sky);border-radius:10px}

.gsearch{width:100%;margin-top:12px;font:inherit;padding:8px 16px;border:2px solid var(--blue);border-radius:18px}
.items .item[hidden]{display:none}
