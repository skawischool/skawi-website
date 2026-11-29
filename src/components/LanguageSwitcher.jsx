import { useEffect, useRef, useState } from 'react';
import './LanguageSwitcher.css';

const languages = ['PL', 'UA', 'EN', 'SP', 'RU'];

// Only the first-screen headline changes language; all other site copy remains Ukrainian.
export default function LanguageSwitcher({ active = 'UA', onChange }) {
  const [open, setOpen] = useState(false);
  const mobileRef = useRef(null);
  useEffect(() => {
    const outside = e => { if (!mobileRef.current?.contains(e.target)) setOpen(false); };
    const escape = e => { if (e.key === 'Escape') setOpen(false); };
    const close = () => setOpen(false);
    const desktop = window.matchMedia('(min-width:768px)');
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', close);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); desktop.removeEventListener('change', close); };
  }, []);
  return (
    <>
    <div className="language-switcher" role="group" aria-label="Мови сайту">
      {languages.map((language, index) => (
        <span className="language-switcher__item" key={language}>
          {index > 0 && <span className="language-switcher__divider" aria-hidden="true" />}
          <button
            type="button"
            onClick={() => onChange?.(language)}
            className={language === active ? 'language-switcher__button is-active' : 'language-switcher__button'}
            aria-pressed={language === active}
            title={language}
          >
            {language}
          </button>
        </span>
      ))}
    </div>
    <div className="language-mobile" ref={mobileRef}>
      <button className="language-mobile__trigger" type="button" aria-label="Мови сайту" aria-expanded={open} aria-controls="mobile-languages" onClick={() => setOpen(v => !v)}>
        {active}<svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true"><path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <div id="mobile-languages" className={'language-mobile__options'+(open?' is-open':'')} inert={!open}>
        {languages.filter(code => code !== active).map(code => <button key={code} type="button" onClick={() => {onChange?.(code);setOpen(false);mobileRef.current?.querySelector('.language-mobile__trigger')?.focus();}}>{code}</button>)}
      </div>
    </div>
    </>
  );
}
