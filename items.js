;(() => {
  "use strict";
  const data = window.HANDBOOK_ITEMS;
  const q = document.getElementById("item-q");
  const cat = document.getElementById("item-category");
  const more = document.getElementById("item-more");
  const cards = document.getElementById("item-results");
  const status = document.getElementById("item-status");
  if (!q || !cat || !more || !cards || !status) return;
  if (!data) { status.textContent = "The item index is temporarily unavailable."; return; }
  const norm = s => s.toLowerCase().trim().replace(/\s+/g, " ");
  const rows = data.records.map((row) => ({row,key:norm(row[0])}));
  for (const [i,label] of data.categories.entries()) {
    const o = document.createElement("option"); o.value=String(i); o.textContent=label; cat.append(o);
  }
  let limit = 24;
  function link(text, href) {
    const a = document.createElement("a"); a.textContent = text; a.href = href; return a;
  }
  function recipeLink(name, number) {
    const a=link(number===1?"See recipe":"See "+number+" recipes","#finder");
    a.addEventListener("click",() => {
      const q2=document.getElementById("q"), filter=document.getElementById("category");
      if (!q2) return;
      if (filter) filter.value="";
      q2.value=name; q2.dispatchEvent(new Event("input"));
    });
    return a;
  }
  function render() {
    const term=norm(q.value), words=term.split(" ").filter(Boolean);
    const results=rows.filter(x=>(cat.value===""||String(x.row[1])===cat.value)&&words.every(w=>x.key.includes(w)));
    if(term)results.sort((a,b)=>Number(b.key===term)-Number(a.key===term)||Number(b.key.startsWith(term))-Number(a.key.startsWith(term)));
    cards.replaceChildren();
    status.textContent=results.length ? results.length.toLocaleString()+" "+(results.length===1?"item":"items")+(term?' for “'+q.value.trim()+'”':'')+"." : "No matching items in this index.";
    more.hidden=results.length<=limit;
    for(const {row:[name,group,icon,source,n]} of results.slice(0,limit)){
      const article=document.createElement("article");article.className="card";
      const title=document.createElement("h3");
      if(icon){
        const image=document.createElement("img");image.className="item-icon";image.alt="";image.width=22;image.height=22;image.loading="lazy";image.decoding="async";image.referrerPolicy="no-referrer";
        image.addEventListener("error",()=>image.hidden=true,{once:true});image.src="https://cubiccastles.com/recipe_html/"+data.prefixes[Number(icon[0])]+icon.slice(1)+".png";title.append(image);
      }
      title.append(name);article.append(title);
      const type=document.createElement("p");type.className="meta";type.textContent=data.categories[group];article.append(type);
      if(source||!n){
        const note=document.createElement("p");note.textContent=source||"Listed in the official item index; how to get it hasn’t been verified in this guide yet.";article.append(note);
      }
      if(n)article.append(recipeLink(name,n));
      if(name==="Cubits")article.append(link("See the Cubits guide","#cubits"));
      if(name.includes("Dehydrated Cube")&&!name.startsWith("Valentine"))article.append(link("See the Dehydrated Cubes guide","#dehydrated-cubes"));
      cards.append(article);
    }
  }
  const reset=()=>{limit=24;render()};
  q.addEventListener("input",reset);cat.addEventListener("change",reset);
  more.addEventListener("click",()=>{limit+=24;render()});
  document.querySelectorAll("[data-item-query]").forEach(b=>b.addEventListener("click",()=>{q.value=b.dataset.itemQuery;cat.value="";reset();q.focus()}));
  render();
})();
