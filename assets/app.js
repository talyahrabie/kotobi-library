const fmt=n=>n+" ج.م";
async function loadCatalog(){const r=await fetch("data/catalog.json");return (await r.json()).books}
function card(b){return `<article class="card"><a href="book.html?id=${b.id}"><div class="cov">${b.cover?`<img src="${b.cover}" alt="غلاف ${b.title}" loading="lazy">`:""}${b.badge?`<span class="badge">${b.badge}</span>`:""}</div></a>
<div class="bd"><span class="cat">${b.category}</span><h3><a href="book.html?id=${b.id}">${b.title}</a></h3>
<div class="author">${b.author}</div><div class="price">ابتداءً من ${fmt(b.prices["7"])}</div></div></article>`}
