'use strict';
const courses=document.querySelector('#courses');
if(courses){
  const controls=document.querySelector('.controls');
  const field=document.querySelector('#field');
  const order=document.querySelector('#order');
  const original=Array.from(courses.children);
  const title=row=>row.querySelector('.course-title').textContent.trim();
  const grade=row=>Number(row.querySelector('.course-grade').textContent);
  function filter(){
    const rows=original.slice();
    if(order.value==='1')rows.sort((a,b)=>grade(b)-grade(a));
    if(order.value==='2')rows.sort((a,b)=>title(a).localeCompare(title(b),'en'));
    for(const row of rows){
      row.hidden=!!field.value&&row.dataset.field!==field.value;
      courses.append(row);
    }
    controls.querySelector('output').textContent=rows.filter(r=>!r.hidden).length+' of '+rows.length+' courses';
  }
  controls.addEventListener('change',filter);
  controls.hidden=false;
  filter();
}
const views=document.querySelectorAll('.view');
if(views.length){
  const resize=view=>view.querySelector('iframe').style.transform='scale('+(view.getBoundingClientRect().width/1280)+')';
  const watcher=window.ResizeObserver?new ResizeObserver(entries=>entries.forEach(e=>resize(e.target))):null;
  views.forEach(el=>{resize(el);watcher?.observe(el)});
  if(!watcher)window.addEventListener('resize',()=>views.forEach(resize));
}
const previews=document.querySelectorAll('.evidence');
if(previews.length&&window.HTMLDialogElement&&HTMLDialogElement.prototype.showModal){
  const dialog=document.createElement('dialog');
  const image=document.createElement('img');
  const bar=document.createElement('div');
  const original=document.createElement('a');
  const close=document.createElement('button');
  original.textContent='Full size ↗';
  original.target='_blank';
  original.rel='noopener';
  close.textContent='Close ×';
  bar.append(original,close);
  dialog.append(image,bar);
  document.body.append(dialog);
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  previews.forEach(link=>link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    const name=link.closest('article').querySelector('h3').textContent.trim();
    image.alt=name;
    dialog.setAttribute('aria-label',name);
    original.href=image.src=link.href;
    dialog.showModal();
    close.focus({preventScroll:true});
    e.preventDefault();
  }));
}
