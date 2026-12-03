import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import privacySource from '../../docs/legal/SKAWI_privacy_policy.md?raw';
import dataSource from '../../docs/legal/SKAWI_personal_data_rules.md?raw';
import './Footer.css';

const copy = {
 UA: ['Усі права захищені.', 'Політика конфіденційності', 'Правила обробки персональних даних', 'Написати на пошту'],
 RU: ['Все права защищены.', 'Политика конфиденциальности', 'Правила обработки персональных данных', 'Написать на почту'],
 PL: ['Wszelkie prawa zastrzeżone.', 'Polityka prywatności', 'Zasady przetwarzania danych osobowych', 'Napisz e-mail'],
 EN: ['All rights reserved.', 'Privacy policy', 'Personal data processing rules', 'Send an email'],
 SP: ['Todos los derechos reservados.', 'Política de privacidad', 'Normas de tratamiento de datos personales', 'Enviar un correo'],
};
const base = import.meta.env.BASE_URL;
const links = [
 ['instagram', 'Instagram', 'https://www.instagram.com/skawi.pl_school?cplk=MTlkbW1kd3QycGdscA=='],
 ['facebook', 'Facebook', 'https://www.facebook.com/share/1ChZqasTbN/'],
 ['telegram', 'Telegram', 'https://t.me/Mykhailovska_Viktroia'],
 ['mail', null, 'mailto:skawischool@gmail.com'],
];
const legalLabels = {
 UA: ['Закрити', 'Проєкт для погодження'],
 RU: ['Закрыть', 'Проект для согласования'],
 PL: ['Zamknij', 'Projekt do zatwierdzenia'],
 EN: ['Close', 'Draft for approval'],
 SP: ['Cerrar', 'Borrador para aprobación'],
};
function legalSections(source, language) {
 const code = language === 'SP' ? 'ES' : language;
 const blocks = source.split(/^## /m);
 const block = blocks.find(part => part.startsWith(code + ' — ')) ?? blocks.find(part => part.startsWith('UA — '));
 if (!block) return [];
 return block.split(/^### /m).slice(1).map(part => {
  const [heading, ...rest] = part.trim().split('\n');
  return {heading, paragraphs: rest.join('\n').replace(/\n---\s*$/, '').trim().split(/\n\s*\n/).filter(Boolean)};
 });
}
function LegalModal({kind, language, title, onClose, onModalChange}) {
 const ref = useRef(null), closeRef = useRef(null);
 const [closing, setClosing] = useState(false);
 const timer = useRef(null);
 const [closeLabel, draftLabel] = legalLabels[language] ?? legalLabels.UA;
 useEffect(() => {
  const dialog = ref.current;
  const old = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  dialog.showModal();
  onModalChange?.(true);
  closeRef.current?.focus({preventScroll:true});
  return () => {
   clearTimeout(timer.current);
   dialog.close();
   document.body.style.overflow = old;
   onModalChange?.(false);
  };
 }, [onModalChange]);
 const close = () => {
  if (timer.current !== null) return;
  setClosing(true);
  timer.current = setTimeout(onClose, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350);
 };
 const sections = legalSections(kind === 'privacy' ? privacySource : dataSource, language);
 return createPortal(
  <dialog ref={ref} className={'footer-legal-modal'+(closing?' is-closing':'')} aria-labelledby="footer-legal-title" lang={language==='SP'?'es':language==='UA'?'uk':language.toLowerCase()} data-lenis-prevent onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
   <div className="footer-legal-modal__panel">
    <header className="footer-legal-modal__header">
     <h2 id="footer-legal-title">{title}</h2>
     <button ref={closeRef} className="footer-legal-modal__close" type="button" aria-label={closeLabel} onClick={close}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect width="28" height="28" rx="14" fill="#023536"/><path d="M15.7279 14.3137L20.6777 9.36396L19.2635 7.94975L14.3137 12.8995L9.36397 7.94976L7.94976 9.36396L12.8995 14.3137L7.94976 19.2635L9.36397 20.6777L14.3137 15.7279L19.2635 20.6777L20.6777 19.2635L15.7279 14.3137Z" fill="#F6FFFC"/></svg>
     </button>
    </header>
    <div className="footer-legal-modal__body" data-lenis-prevent tabIndex={0}>
     <p className="footer-legal-modal__draft">{draftLabel}</p>
     {sections.map(({heading,paragraphs})=><section key={heading}><h3>{heading}</h3>{paragraphs.map((paragraph,i)=><p key={i}>{paragraph.split(/(\*\*[^*]+\*\*)/g).map((part,j)=>part.startsWith('**')&&part.endsWith('**')?<strong key={j}>{part.slice(2,-2)}</strong>:part)}</p>)}</section>)}
    </div>
   </div>
  </dialog>, document.body);
}
export default function Footer({language='UA', inert=false, onModalChange}) {
 const [legal, setLegal] = useState(null);
 const trigger = useRef(null);
 const openLegal = (kind, event) => {trigger.current=event.currentTarget;setLegal(kind);};
 const closeLegal = () => {setLegal(null);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}));};
 const [rights, privacy, data, email] = copy[language] ?? copy.UA;
 return <><footer className="footer" inert={inert}>
  <div className="footer__top">
   <img className="footer__logo" src={base+'images/logo.webp'} width="130" height="130" alt="SKAWI Premium"/>
   <div className="footer__social">
    {links.map(([icon,label,href]) => {
     const img = <img src={base+'icons/footer-'+icon+'.svg'} width="36" height="36" alt=""/>;
     return href ? <a key={icon} href={href} aria-label={label ?? email} {...(href.startsWith('https:')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{img}</a> : <span key={icon} role="img" aria-label={label}>{img}</span>;
    })}
   </div>
  </div>
  <div className="footer__wordmark" aria-hidden="true">SKAWI</div>
  <div className="footer__bottom">
   <p>© 2022–2026 Skawi Szkoła języka polskiego dla cudzoziemców. <span className="footer__rights">{rights}</span></p>
   <div className="footer__legal"><button type="button" onClick={e=>openLegal('privacy',e)}>{privacy}</button><button type="button" onClick={e=>openLegal('data',e)}>{data}</button></div>
  </div>
 </footer>{legal && <LegalModal kind={legal} language={language} title={legal==='privacy'?privacy:data} onClose={closeLegal} onModalChange={onModalChange} />}</>;
}
