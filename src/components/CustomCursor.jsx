import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './CustomCursor.css';

export default function CustomCursor() {
 const ref = useRef(null);
 useEffect(() => {
  const mainCursor = ref.current;
  let cursor = mainCursor;
  let legalCursor = null;
  let legalDialog = null;
  const releaseLegalCursor = () => {
   legalCursor?.remove();
   legalCursor = null;
   legalDialog = null;
   cursor = mainCursor;
  };
  const selectCursor = (dialog) => {
   if (dialog === legalDialog) return;
   cursor.classList.remove('is-visible');
   releaseLegalCursor();
   if (!dialog) return;
   legalDialog = dialog;
   legalCursor = mainCursor.cloneNode(true);
   legalCursor.className = 'skawi-custom-cursor skawi-custom-cursor--legal';
   legalCursor.removeAttribute('style');
   dialog.appendChild(legalCursor);
   cursor = legalCursor;
  };
  const root = document.documentElement;
  const media = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forced = matchMedia('(forced-colors: active)');
  let pressed = false;
  let lastX = 0, lastY = 0;
  const hide = () => {
   root.classList.remove('skawi-cursor-active');
   cursor.classList.remove('is-visible','is-hover','is-text','is-pressed','is-dark');
   pressed = false;
  };
  const darkAt = (el, y) => {
   // Resolve the Team gradient before inspecting descendant backgrounds.
   const team = el.closest('.team');
   if (team) {
    const rect = team.getBoundingClientRect();
    const split = matchMedia('(max-width: 700px)').matches ? .57 : .51896;
    return y >= rect.top + rect.height * split;
   }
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
   if (!(el instanceof Element) || el.closest('input, textarea, select, [contenteditable], video[controls], dialog[open]:not(.footer-legal-modal), iframe') || e.clientX >= root.clientWidth || e.clientY >= root.clientHeight) {hide();return;}
   const dialog = el.closest('.footer-legal-modal[open]');
   selectCursor(dialog);
   const rect = dialog?.getBoundingClientRect();
   if (rect && (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top || e.clientY >= rect.bottom)) {hide();return;}
   cursor.style.setProperty('--cursor-x', (e.clientX - (rect?.left ?? 0))+'px');
   cursor.style.setProperty('--cursor-y', (e.clientY - (rect?.top ?? 0))+'px');
   lastX = e.clientX; lastY = e.clientY;
   cursor.classList.toggle('is-hover', !!el.closest('a[href], button:not(:disabled), [role="button"], label, summary'));
   // Check actual text rectangles, not the entire section or card.
   let overText = false;
   const textNode = el.closest('h1,h2,h3,h4,h5,h6,p,span,li,blockquote,figcaption,a,button,label,strong,em,small,td,th');
   if (textNode) {
    const walker = document.createTreeWalker(textNode, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walker.nextNode()) {
     if (!walker.currentNode.textContent.trim()) continue;
     range.selectNodeContents(walker.currentNode);
     if (Array.from(range.getClientRects()).some(r => e.clientX >= r.left-12 && e.clientX <= r.right+12 && e.clientY >= r.top-12 && e.clientY <= r.bottom+12)) { overText = true; break; }
    }
   }
   cursor.classList.toggle('is-text', overText);
   cursor.classList.toggle('is-dark', darkAt(el, e.clientY));
   cursor.classList.toggle('is-pressed', pressed);
   cursor.classList.add('is-visible');
   root.classList.add('skawi-cursor-active');
  };
  const down = e => {if(e.pointerType==='mouse'&&cursor.classList.contains('is-visible')){pressed=true;cursor.classList.add('is-pressed');}};
  const up = () => {pressed=false;cursor.classList.remove('is-pressed');};
  const leave = e => {if(!e.relatedTarget)hide();};
  const reset = () => hide();
  const scroll = () => {if(!cursor.classList.contains('is-visible'))return; const x=lastX,y=lastY;const el=document.elementFromPoint(x,y);if(el)move({target:el,clientX:x,clientY:y,pointerType:'mouse'});else hide();};
  const observer = new MutationObserver(() => {
   if (legalDialog && (!legalDialog.isConnected || !legalDialog.open)) {hide();releaseLegalCursor();}
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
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
   observer.disconnect();
   releaseLegalCursor();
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
