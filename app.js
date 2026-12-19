'use strict';
const rows=window.CRAFT_CATALOG, q=document.getElementById('q'), cat=document.getElementById('category'), out=document.getElementById('results'), status=document.getElementById('status'), more=document.getElementById('more');
const normalize=s=>s.toLowerCase().trim().replace(/\s+/g,' ');
const flat=rows.map(([category,ingredients,tools,outputs])=>({category,ingredients,tools,outputs,keywords:normalize([category,...ingredients.map(x=>x[0]),...tools.map(x=>x[0]),...outputs.map(x=>x[0])].join(' '))}));
for(const name of new Set(rows.map(r=>r[0]))){const opt=document.createElement('option');opt.value=opt.textContent=name;cat.append(opt)}
let count=36,exact=false;
function find(term){q.value=term;cat.value='';count=36;exact=true;render();q.focus()}
function nameButton(name){const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-label','Find recipes for '+name);b.addEventListener('click',()=>find(name));return b}
function line(parent,label,list){if(!list.length)return;const p=document.createElement('p');p.append(label+': ');list.forEach(([name,qty],i)=>{if(i)p.append(' + ');if(qty!==1)p.append(qty+' × ');p.append(nameButton(name))});parent.append(p)}
function render(){const term=normalize(q.value);const words=term.split(' ');const matches=flat.filter(r=>(!cat.value||r.category===cat.value)&&(!term||(exact?[...r.outputs,...r.ingredients,...r.tools].some(([n])=>normalize(n)===term):words.every(w=>r.keywords.includes(w))))).sort((a,b)=>Number(b.outputs.some(([n])=>normalize(n)===term))-Number(a.outputs.some(([n])=>normalize(n)===term)));
out.replaceChildren();status.textContent=matches.length?matches.length+' '+(matches.length===1?'recipe':'recipes')+(term?' for “'+q.value.trim()+'”':'')+'.':'No matching recipes. Try an item name or clear the category filter.';more.hidden=matches.length<=count;
for(const r of matches.slice(0,count)){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');r.outputs.forEach(([name,qty],i)=>{if(i)h.append(' + ');if(qty!==1)h.append(qty+' × ');h.append(nameButton(name))});const m=document.createElement('div');m.className='meta';m.textContent=r.category;card.append(h,m);if(r.ingredients.length)line(card,'Ingredients',r.ingredients);else{const hidden=document.createElement('p');hidden.textContent='Ingredients not disclosed in the published index.';card.append(hidden)}line(card,'Tool',r.tools);out.append(card)}
}
q.addEventListener('input',()=>{count=36;exact=false;render()});cat.addEventListener('change',()=>{count=36;render()});more.addEventListener('click',()=>{count+=36;render()});document.querySelectorAll('[data-lookup]').forEach(b=>b.addEventListener('click',()=>find(b.dataset.lookup)));render();


;(() => {
  const widget = document.getElementById('coffee-widget');
  const close = document.getElementById('coffee-close');
  if (!widget || !close) return;
  const minimize = () => {
    widget.open = false;
    widget.querySelector('summary').focus();
  };
  close.addEventListener('click', minimize);
  widget.addEventListener('keydown', e => {
    if (widget.open && e.key === 'Escape') {
      e.preventDefault();
      minimize();
    }
  });
})();
