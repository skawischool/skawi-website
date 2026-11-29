import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './CustomCursor.css';

export default function CustomCursor() {
 const ref = useRef(null);
 useEffect(() => {
  const cursor = ref.current;
  const root = document.documentElement;
  const media = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forced = matchMedia('(forced-colors: active)');
  let pressed = false;
  const hide = () => {
   root.classList.remove('skawi-cursor-active');
   cursor.classList.remove('is-visible','is-hover','is-pressed','is-dark');
   pressed = false;
  };
  const darkAt = (el) => {
   for (let node = el; node && node !== root; node = node.parentElement) {
    const bg = getComputedStyle(node).backgroundColor;
    const rgb = bg.match(/[\d.]+/g)?.map(Number);
    if (rgb?.length >= 3 && (rgb.length === 3 || rgb[3] >= .75)) {
     return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2] < 110;
    }
   }
   return false;
  };
  const move = (e) => {
   if (!media.matches || reduced.matches || forced.matches || e.pointerType !== 'mouse') {hide();return;}
   const el = e.target;
   if (!(el instanceof Element) || el.closest('input, textarea, select, [contenteditable], video[controls], dialog[open], iframe') || e.clientX >= root.clientWidth || e.clientY >= root.clientHeight) {hide();return;}
   cursor.style.setProperty('--cursor-x', e.clientX+'px');
   cursor.style.setProperty('--cursor-y', e.clientY+'px');
   cursor.classList.toggle('is-hover', !!el.closest('a[href], button:not(:disabled), [role="button"], label, summary'));
   cursor.classList.toggle('is-dark', darkAt(el));
   cursor.classList.toggle('is-pressed', pressed);
   cursor.classList.add('is-visible');
   root.classList.add('skawi-cursor-active');
  };
  const down = e => {if(e.pointerType==='mouse'&&cursor.classList.contains('is-visible')){pressed=true;cursor.classList.add('is-pressed');}};
  const up = () => {pressed=false;cursor.classList.remove('is-pressed');};
  const leave = e => {if(!e.relatedTarget)hide();};
  const reset = () => hide();
  const scroll = () => {if(!cursor.classList.contains('is-visible'))return; const x=parseFloat(cursor.style.getPropertyValue('--cursor-x')),y=parseFloat(cursor.style.getPropertyValue('--cursor-y'));const el=document.elementFromPoint(x,y);if(el)move({target:el,clientX:x,clientY:y,pointerType:'mouse'});else hide();};
  window.addEventListener('pointermove',move,{passive:true});
  window.addEventListener('pointerdown',down,{passive:true});
  window.addEventListener('pointerup',up,{passive:true});
  window.addEventListener('pointercancel',hide);
  document.addEventListener('pointerout',leave);
  window.addEventListener('blur',hide);
  document.addEventListener('visibilitychange',hide);
  window.addEventListener('scroll',scroll,{passive:true,capture:true});
  [media,reduced,forced].forEach(m=>m.addEventListener('change',reset));
  return ()=>{
   hide();
   window.removeEventListener('pointermove',move);
   window.removeEventListener('pointerdown',down);
   window.removeEventListener('pointerup',up);
   window.removeEventListener('pointercancel',hide);
   document.removeEventListener('pointerout',leave);
   window.removeEventListener('blur',hide);
   document.removeEventListener('visibilitychange',hide);
   window.removeEventListener('scroll',scroll,true);
   [media,reduced,forced].forEach(m=>m.removeEventListener('change',reset));
  };
 },[]);
 return createPortal(<div ref={ref} className="skawi-custom-cursor" aria-hidden="true"><span>SKAWI</span></div>,document.body);
}
