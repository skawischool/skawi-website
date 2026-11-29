import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import './Header.css';

const groups = [['#about','#team','#gallery'],['#services','#enrollment','#test'],['#benefits','#awards','#reviews']];
const pending = new Set();
const headerTranslations = {
  "UA": {
    "nav": [
      "Про школу",
      "Навчання",
      "Чому SKAWI",
      "Тарифи",
      "Контакти"
    ],
    "sub": [
      "Про нас",
      "Наші викладачі",
      "Галерея",
      "Наші послуги",
      "Як почати навчання",
      "Тест на рівень мови",
      "Наші переваги",
      "Наші нагороди",
      "Відгуки"
    ],
    "cta": "ПОЧАТИ НАВЧАННЯ",
    "open": "Відкрити меню",
    "close": "Закрити меню",
    "soon": "Незабаром"
  },
  "PL": {
    "nav": [
      "O szkole",
      "Nauka",
      "Dlaczego SKAWI",
      "Cennik",
      "Kontakt"
    ],
    "sub": [
      "O nas",
      "Nasi lektorzy",
      "Galeria",
      "Nasze usługi",
      "Jak zacząć naukę",
      "Test poziomujący",
      "Nasze zalety",
      "Nasze nagrody",
      "Opinie"
    ],
    "cta": "ROZPOCZNIJ NAUKĘ",
    "open": "Otwórz menu",
    "close": "Zamknij menu",
    "soon": "Wkrótce"
  },
  "EN": {
    "nav": [
      "About the school",
      "Learning",
      "Why SKAWI",
      "Pricing",
      "Contact"
    ],
    "sub": [
      "About us",
      "Our teachers",
      "Gallery",
      "Our services",
      "How to start learning",
      "Language level test",
      "Our benefits",
      "Our awards",
      "Reviews"
    ],
    "cta": "START LEARNING",
    "open": "Open menu",
    "close": "Close menu",
    "soon": "Coming soon"
  },
  "SP": {
    "nav": [
      "La escuela",
      "Aprendizaje",
      "Por qué SKAWI",
      "Tarifas",
      "Contacto"
    ],
    "sub": [
      "Sobre nosotros",
      "Nuestros profesores",
      "Galería",
      "Nuestros servicios",
      "Cómo empezar",
      "Prueba de nivel",
      "Nuestras ventajas",
      "Nuestros premios",
      "Opiniones"
    ],
    "cta": "EMPEZAR A APRENDER",
    "open": "Abrir menú",
    "close": "Cerrar menú",
    "soon": "Próximamente"
  },
  "RU": {
    "nav": [
      "О школе",
      "Обучение",
      "Почему SKAWI",
      "Тарифы",
      "Контакты"
    ],
    "sub": [
      "О нас",
      "Наши преподаватели",
      "Галерея",
      "Наши услуги",
      "Как начать обучение",
      "Тест на уровень языка",
      "Наши преимущества",
      "Наши награды",
      "Отзывы"
    ],
    "cta": "НАЧАТЬ ОБУЧЕНИЕ",
    "open": "Открыть меню",
    "close": "Закрыть меню",
    "soon": "Скоро"
  }
};
export default function Header({ language = 'UA', onLanguageChange, onSectionNavigate }) {
  const copy = headerTranslations[language] ?? headerTranslations.UA;
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded,setExpanded]=useState(null);
  const [sectionHosts,setSectionHosts]=useState([]);
  const [menuOrigin,setMenuOrigin]=useState({x:0,y:42});
  const sectionTrigger=useRef(null);
  const [floatingOpen,setFloatingOpen]=useState(false);
  const floatingRef=useRef(null);
  const floatingButtonRef=useRef(null);
  const headerRef=useRef(null);
  const groupRefs=useRef([]);
  const ctaRef = useRef(null);
  const closeMenus=()=>{setExpanded(null);setMenuOpen(false);setFloatingOpen(false);};
  useEffect(()=>{
    const outside=e=>{if(!headerRef.current?.contains(e.target) && !floatingRef.current?.contains(e.target)){setExpanded(null);setMenuOpen(false);}};
    const escape=e=>{if(e.key==='Escape'){if(expanded!==null){setExpanded(null);(floatingOpen ? floatingRef.current?.querySelectorAll('.hero-header__group-trigger')[expanded] : groupRefs.current[expanded])?.focus();}else {setMenuOpen(false);setFloatingOpen(false);if(floatingOpen) sectionTrigger.current?.focus({preventScroll:true});}}};
    const desktop=window.matchMedia('(min-width:1321px)');
    const resize=()=>{setExpanded(null);setMenuOpen(false);setFloatingOpen(false);};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape);
    desktop.addEventListener('change',resize);
    return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);desktop.removeEventListener('change',resize);};
  },[expanded,floatingOpen]);
  useEffect(() => {
    if (!menuOpen && !floatingOpen) return;
    const mobile = window.matchMedia('(max-width:767px)');
    const previous = document.body.style.overflow;
    const sync = () => { document.body.style.overflow = mobile.matches ? 'hidden' : previous; };
    sync();
    mobile.addEventListener('change', sync);
    return () => { mobile.removeEventListener('change', sync); document.body.style.overflow = previous; };
  }, [menuOpen,floatingOpen]);
  useEffect(() => {
    const targets = ['#services > .services','#about > .about-us','#team > .team','#gallery','#benefits > .benefits','#awards > .awards','#reviews','#enrollment','#pricing','#test','#contacts','.footer'];
    setSectionHosts(targets.map(selector=>document.querySelector(selector)).filter(Boolean));
    const mobile=window.matchMedia('(max-width:767px)');
    const resize=()=>{if(!mobile.matches)setFloatingOpen(false);};
    mobile.addEventListener('change',resize);
    return ()=>mobile.removeEventListener('change',resize);
  }, []);
  useEffect(() => {
    if (!sectionHosts.length) return;
    const mobile=window.matchMedia('(max-width:767px)');
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        const button=entry.target.querySelector(':scope > .skawi-section-menu-trigger');
        if(button) button.classList.toggle('is-in-view',entry.isIntersecting && mobile.matches);
      }
    },{threshold:0,rootMargin:'0px 0px -18% 0px'});
    const sync=()=>{
      observer.disconnect();
      for(const host of sectionHosts) {
        const button=host.querySelector(':scope > .skawi-section-menu-trigger');
        if(!mobile.matches) button?.classList.remove('is-in-view');
        else observer.observe(host);
      }
    };
    sync();
    mobile.addEventListener('change',sync);
    return ()=>{observer.disconnect();mobile.removeEventListener('change',sync);};
  },[sectionHosts]);
  const openSectionMenu = (event) => {
    const trigger=event.currentTarget;
    const rect=trigger.getBoundingClientRect();
    sectionTrigger.current=trigger;
    setMenuOrigin({x:rect.left+rect.width/2,y:rect.top+rect.height/2});
    setExpanded(null);setMenuOpen(false);setFloatingOpen(true);
  };
  const closeSectionMenu = () => {
    setExpanded(null);setFloatingOpen(false);
    requestAnimationFrame(()=>sectionTrigger.current?.focus({preventScroll:true}));
  };
  const go=(e,href)=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(!document.querySelector(href)){e.preventDefault();return;}
    closeMenus();
    if(onSectionNavigate){e.preventDefault();onSectionNavigate(href);}
  };
  const navLink=(href,label,child=false)=>pending.has(href)
    ? <span className="hero-header__unavailable" aria-disabled="true" title={copy.soon}>{label}<small>{copy.soon}</small></span>
    : <a href={href} onClick={e=>go(e,href)}>{label}{child&&<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.2"/></svg>}</a>;

  useLayoutEffect(() => {
    const header = headerRef.current;
    const hero = header?.closest('.hero');
    if (!header || !hero) return;
    const sync = () => {
      const a = header.getBoundingClientRect(), b = hero.getBoundingClientRect();
      header.style.setProperty('--mobile-menu-width', b.width + 'px');
      header.style.setProperty('--mobile-menu-left', (a.left-b.left+header.clientLeft) + 'px');
      const toggle = header.querySelector('.hero-header__toggle');
      if (toggle) {
        const t = toggle.getBoundingClientRect();
        header.style.setProperty('--menu-reveal-x', (t.left + t.width / 2 - b.left) + 'px');
        header.style.setProperty('--menu-reveal-y', (t.top + t.height / 2 - a.top + 14) + 'px');
      }
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(hero);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  const labelRef = useRef(null);
  const arrowRef = useRef(null);

  useLayoutEffect(() => {
    const button = ctaRef.current;
    const label = labelRef.current;
    const arrow = arrowRef.current;
    if (!button || !label || !arrow) return;

    const updateSwapDistance = () => {
      const style = window.getComputedStyle(button);
      const horizontalPadding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const usableWidth = button.clientWidth - horizontalPadding;
      button.style.setProperty('--cta-label-travel', `${usableWidth - label.offsetWidth}px`);
      button.style.setProperty('--cta-arrow-travel', `${-(usableWidth - arrow.offsetWidth)}px`);
    };

    updateSwapDistance();
    const observer = new ResizeObserver(updateSwapDistance);
    observer.observe(button);
    observer.observe(label);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <header className={menuOpen ? "hero-header is-menu-open" : "hero-header"} ref={headerRef}>
      <button
        className="hero-header__toggle"
        type="button"
        aria-label={menuOpen ? copy.close : copy.open}
        aria-expanded={menuOpen}
        aria-controls="skawi-navigation"
        onClick={() => {setMenuOpen(open=>!open);setExpanded(null);}}
      >
        <span /><span /><span />
        <svg className="hero-header__close-icon" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect width="28" height="28" rx="14" fill="#023536"/><path d="M15.7279 14.3137L20.6777 9.36396L19.2635 7.94975L14.3137 12.8995L9.36397 7.94976L7.94976 9.36396L12.8995 14.3137L7.94976 19.2635L9.36397 20.6777L14.3137 15.7279L19.2635 20.6777L20.6777 19.2635L15.7279 14.3137Z" fill="#F6FFFC"/></svg>
      </button>
      <nav id="skawi-navigation" className={menuOpen ? 'hero-header__nav is-open' : 'hero-header__nav'} aria-label="Основная навигация">
        {groups.map((links,i)=><div className="hero-header__group" key={i} onMouseEnter={()=>{if(window.matchMedia('(min-width:1321px) and (hover:hover) and (pointer:fine)').matches)setExpanded(i);}} onMouseLeave={()=>{if(window.matchMedia('(min-width:1321px) and (hover:hover) and (pointer:fine)').matches)setExpanded(v=>v===i?null:v);}}>
          <button type="button" className="hero-header__group-trigger" ref={el=>{groupRefs.current[i]=el;}} aria-expanded={expanded===i} aria-controls={'skawi-subnav-'+i} onClick={()=>setExpanded(v=>v===i?null:i)}>
            {copy.nav[i]}<svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div id={'skawi-subnav-'+i} className={'hero-header__dropdown'+(expanded===i?' is-expanded':'')} inert={expanded!==i}>
            <div className="hero-header__dropdown-inner">{links.map((href,j)=><div className="hero-header__dropdown-item" key={href} style={{'--item':j}}>{navLink(href,copy.sub[i*3+j],true)}</div>)}</div>
          </div>
        </div>)}
        <div className="hero-header__direct">{navLink('#pricing',copy.nav[3])}</div>
        <div className="hero-header__direct">{navLink('#contacts',copy.nav[4])}</div>
      </nav>
      <LanguageSwitcher active={language} onChange={onLanguageChange} />
      <a className="hero-header__cta" href="#pricing" ref={ctaRef} onClick={e=>go(e,"#pricing")}>
        <span className="hero-header__cta-label" ref={labelRef}>{copy.cta}</span>
        <span className="hero-header__arrow" aria-hidden="true" ref={arrowRef}>
          <img className="hero-header__arrow-default" src={`${import.meta.env.BASE_URL}icons/cta-arrow.svg`} width="36" height="36" alt="" />
          <img className="hero-header__arrow-active" src={`${import.meta.env.BASE_URL}icons/cta-arrow-active.svg`} width="36" height="36" alt="" />
        </span>
      </a>
    </header>
    {sectionHosts.map((host,i)=>createPortal(
      <button className="skawi-section-menu-trigger" type="button" aria-label={copy.open} aria-controls="skawi-floating-navigation" aria-expanded={floatingOpen && sectionTrigger.current?.parentElement===host} onClick={openSectionMenu}><span/><span/><span/></button>,host,'section-menu-'+i))}
    {createPortal(
      <div ref={floatingRef} className={'skawi-floating-menu'+(floatingOpen?' is-available is-open':'')} style={{'--section-reveal-x':menuOrigin.x+'px','--section-reveal-y':menuOrigin.y+'px'}}>
        <nav id="skawi-floating-navigation" className={'hero-header__nav skawi-floating-menu__nav'+(floatingOpen?' is-open':'')} aria-label="Основная навигация" inert={!floatingOpen} data-lenis-prevent>
        {groups.map((links,i)=><div className="hero-header__group" key={i}>
          <button type="button" className="hero-header__group-trigger" aria-expanded={expanded===i} aria-controls={'skawi-floating-subnav-'+i} onClick={()=>setExpanded(v=>v===i?null:i)}>
            {copy.nav[i]}<svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div id={'skawi-floating-subnav-'+i} className={'hero-header__dropdown'+(expanded===i?' is-expanded':'')} inert={expanded!==i}>
            <div className="hero-header__dropdown-inner">{links.map((href,j)=><div className="hero-header__dropdown-item" key={href} style={{'--item':j}}>{navLink(href,copy.sub[i*3+j],true)}</div>)}</div>
          </div>
        </div>)}
        <div className="hero-header__direct">{navLink('#pricing',copy.nav[3])}</div>
        <div className="hero-header__direct">{navLink('#contacts',copy.nav[4])}</div>
        </nav>
        <button ref={floatingButtonRef} className="hero-header__toggle skawi-floating-menu__toggle" type="button" aria-label={floatingOpen?copy.close:copy.open} aria-expanded={floatingOpen} aria-controls="skawi-floating-navigation" tabIndex={floatingOpen?0:-1} onClick={closeSectionMenu}>
          <span/><span/><span/>
          <svg className="hero-header__close-icon" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect width="28" height="28" rx="14" fill="#023536"/><path d="M15.7279 14.3137L20.6777 9.36396L19.2635 7.94975L14.3137 12.8995L9.36397 7.94976L7.94976 9.36396L12.8995 14.3137L7.94976 19.2635L9.36397 20.6777L14.3137 15.7279L19.2635 20.6777L20.6777 19.2635L15.7279 14.3137Z" fill="#F6FFFC"/></svg>
        </button>
      </div>, document.body)}
    </>
  );
}
