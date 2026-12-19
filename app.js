'use strict';
const rows=window.CRAFT_CATALOG, q=document.getElementById('q'), cat=document.getElementById('category'), out=document.getElementById('results'), status=document.getElementById('status'), more=document.getElementById('more');
const normalize=s=>s.toLowerCase().trim().replace(/\s+/g,' ');
const artwork=window.CRAFT_ICONS;
const withIcon=(group,index,kind)=>group.map(([name,qty,note],i)=>[name,qty,artwork?.paths?.[artwork?.recipes?.[index]?.[kind]?.[i]],note]);
const flat=rows.map(([category,ingredients,tools,outputs],index)=>({category,ingredients:withIcon(ingredients,index,0),tools:withIcon(tools,index,1),outputs:withIcon(outputs,index,2),keywords:normalize([category,...ingredients.map(x=>x[0]),...tools.map(x=>x[0]),...outputs.map(x=>x[0])].join(' '))}));
for(const name of new Set(rows.map(r=>r[0]))){const opt=document.createElement('option');opt.value=opt.textContent=name;cat.append(opt)}
let count=36,exact=false;
function find(term){q.value=term;cat.value='';count=36;exact=true;render();q.focus()}
function nameButton(name,picture){const b=document.createElement('button');b.type='button';b.className='item-name';
if(picture){const img=document.createElement('img');img.alt='';img.className='item-icon';img.width=22;img.height=22;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>img.hidden=true,{once:true});img.src='https://cubiccastles.com/recipe_html/'+picture;b.append(img)}
b.append(name);b.setAttribute('aria-label','Find recipes for '+name);b.addEventListener('click',()=>find(name));return b}
function line(parent,label,list){if(!list.length)return;const p=document.createElement('p');p.append(label+': ');list.forEach(([name,qty,picture],i)=>{if(i)p.append(' + ');if(qty!==1)p.append(qty+' × ');p.append(nameButton(name,picture))});parent.append(p)}
function render(){const term=normalize(q.value);const words=term.split(' ');const matches=flat.filter(r=>(!cat.value||r.category===cat.value)&&(!term||(exact?[...r.outputs,...r.ingredients,...r.tools].some(([n])=>normalize(n)===term):words.every(w=>r.keywords.includes(w))))).sort((a,b)=>Number(b.outputs.some(([n])=>normalize(n)===term))-Number(a.outputs.some(([n])=>normalize(n)===term)));
out.replaceChildren();status.textContent=matches.length?matches.length+' '+(matches.length===1?'recipe':'recipes')+(term?' for “'+q.value.trim()+'”':'')+'.':'No matching recipes. Try an item name or clear the category filter.';more.hidden=matches.length<=count;
for(const r of matches.slice(0,count)){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');r.outputs.forEach(([name,qty,picture],i)=>{if(i)h.append(' + ');if(qty!==1)h.append(qty+' × ');h.append(nameButton(name,picture))});const m=document.createElement('div');m.className='meta';m.textContent=r.category;card.append(h,m);for(const note of r.outputs.map(x=>x[3]).filter(Boolean)){const p=document.createElement('p');p.className='meta';p.textContent=note;card.append(p)}if(r.ingredients.length)line(card,'Ingredients',r.ingredients);else{const hidden=document.createElement('p');hidden.textContent='Ingredients not disclosed in the published index.';card.append(hidden)}line(card,'Tool',r.tools);out.append(card)}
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
