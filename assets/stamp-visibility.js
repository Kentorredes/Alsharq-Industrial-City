export function mountStampVisibility(button,map,root=document.documentElement){
 let visible=true;
 const text=document.createElement('span');text.className='stamp-switch-label';
 const track=document.createElement('span');track.className='stamp-switch-track';track.setAttribute('aria-hidden','true');
 const thumb=document.createElement('span');thumb.className='stamp-switch-thumb';track.append(thumb);
 button.replaceChildren(text,track);button.removeAttribute('aria-pressed');button.setAttribute('role','switch');
 const paint=()=>{
  const arabic=root.lang==='ar';
  text.textContent=arabic?'الأختام':'Stamps';
  button.setAttribute('aria-checked',String(visible));
  button.title=arabic?(visible?'إخفاء الأختام':'إظهار الأختام'):(visible?'Hide stamps':'Show stamps');
  map.toggleAttribute('data-stamps-hidden',!visible);
 };
 button.addEventListener('click',()=>{visible=!visible;paint()});
 const observer=new MutationObserver(paint);observer.observe(root,{attributes:true,attributeFilter:['lang']});
 paint();return {isVisible:()=>visible,destroy:()=>observer.disconnect()};
}
