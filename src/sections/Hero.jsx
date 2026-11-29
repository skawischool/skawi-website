import { useEffect, useRef } from 'react';
import Header from '../components/Header.jsx';
import Logo from '../components/Logo.jsx';
import './Hero.css';

const heroTitles = {
  UA: ['Твоя Мова.', 'Твоя Свобода.'],
  PL: ['Twój Język.', 'Twoja Wolność.'],
  EN: ['Your Language.', 'Your Freedom.'],
  SP: ['Tu Idioma.', 'Tu Libertad.'],
  RU: ['Твой Язык.', 'Твоя Свобода.'],
};

const mobileTitles = {
  UA: ['Твоя Мова', 'Твоя', 'Свобода'],
  PL: ['Twój Język', 'Twoja', 'Wolność'],
  EN: ['Your Language', 'Your', 'Freedom'],
  SP: ['Tu Idioma', 'Tu', 'Libertad'],
  RU: ['Твой Язык', 'Твоя', 'Свобода'],
};
const mobileCta = {UA:'ПОЧАТИ НАВЧАННЯ',PL:'ROZPOCZNIJ NAUKĘ',EN:'START LEARNING',SP:'EMPEZAR A APRENDER',RU:'НАЧАТЬ ОБУЧЕНИЕ'};

export default function Hero({ revealing = false, language = 'UA', onLanguageChange, onSectionNavigate, onVideoReady }) {
  const videoRef = useRef(null);
  const mobileCtaRef = useRef(null);
  useEffect(() => {
    const button = mobileCtaRef.current;
    if (!button) return;
    const label = button.querySelector('.hero-header__cta-label');
    const arrow = button.querySelector('.hero-header__arrow');
    const measure = () => {
      const style = getComputedStyle(button);
      const width = button.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      button.style.setProperty('--cta-label-travel', Math.max(0,width-label.offsetWidth)+'px');
      button.style.setProperty('--cta-arrow-travel', -Math.max(0,width-arrow.offsetWidth)+'px');
    };
    measure();
    if (!('ResizeObserver' in window)) return;
    const observer = new ResizeObserver(measure);
    observer.observe(button);observer.observe(label);
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;
    let pending = false;
    let disposed = false;
    let ready = false;
    let lastTime = video.currentTime;
    let lastProgress = performance.now();
    let lastRecovery = 0;

    const markReady = () => {
      if (!ready) {
        ready = true;
        onVideoReady?.();
      }
    };
    const active = () => !disposed && inView && !document.hidden && !motion.matches;
    const tryPlay = () => {
      if (!active() || pending || !video.paused) return;
      video.muted = true;
      pending = true;
      Promise.resolve(video.play()).catch(() => {}).finally(() => { pending = false; });
    };
    const sync = () => {
      lastTime = video.currentTime;
      lastProgress = performance.now();
      if (motion.matches) markReady();
      if (active()) tryPlay();
      else video.pause();
    };
    const progress = () => {
      if (Math.abs(video.currentTime - lastTime) > 0.01) {
        lastTime = video.currentTime;
        lastProgress = performance.now();
        markReady();
      }
    };
    const check = () => {
      if (!active()) return;
      progress();
      tryPlay();
      const now = performance.now();
      // A video can be stalled while paused is false. Do not restart downloads
      // while buffering; only nudge the decoder once enough data is available.
      if (!video.paused && !video.seeking && video.readyState >= 3 &&
          now - lastProgress > 1800 && now - lastRecovery > 3500) {
        lastRecovery = now;
        video.pause();
        pending = false;
        tryPlay();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 });
    const events = ['loadeddata', 'canplay', 'canplaythrough', 'waiting', 'stalled', 'pause'];
    events.forEach(event => video.addEventListener(event, tryPlay));
    video.addEventListener('timeupdate', progress);
    video.addEventListener('error', markReady);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', sync);
    motion.addEventListener('change', sync);
    observer.observe(video);
    const watchdog = window.setInterval(check, 500);
    sync();
    return () => {
      disposed = true;
      window.clearInterval(watchdog);
      observer.disconnect();
      events.forEach(event => video.removeEventListener(event, tryPlay));
      video.removeEventListener('timeupdate', progress);
      video.removeEventListener('error', markReady);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pageshow', sync);
      motion.removeEventListener('change', sync);
    };
  }, [onVideoReady]);

  return (
    <section className={revealing ? "hero hero--revealing" : "hero hero--waiting"} id="home" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <video ref={videoRef} className="hero__video" autoPlay muted loop playsInline preload="auto">
          <source src={`${import.meta.env.BASE_URL}videos/video-hero.mp4`} type="video/mp4" />
        </video>
        <div className="hero__gradient" />
      </div>

      <div className="hero__top">
        <Logo />
        <Header language={language} onLanguageChange={onLanguageChange} onSectionNavigate={onSectionNavigate} />
      </div>

      <div className="hero__heading" id="hero-heading">
        <p className="hero__pretitle"><span className="hero__desktop-copy">{heroTitles[language][0]}</span><span className="hero__mobile-copy">{mobileTitles[language][0]}</span></p>
        <h1><span className="hero__desktop-copy">{heroTitles[language][1]}</span><span className="hero__mobile-copy">{mobileTitles[language][1]}<br />{mobileTitles[language][2]}</span></h1>
      </div>
      <a ref={mobileCtaRef} className="hero-header__cta hero__mobile-cta" href="#pricing" onClick={e => {if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onSectionNavigate) {e.preventDefault();onSectionNavigate('#pricing');}}}>
        <span className="hero-header__cta-label">{mobileCta[language]}</span>
        <span className="hero-header__arrow" aria-hidden="true">
          <img className="hero-header__arrow-default" src={`${import.meta.env.BASE_URL}icons/cta-arrow.svg`} width="36" height="36" alt="" />
          <img className="hero-header__arrow-active" src={`${import.meta.env.BASE_URL}icons/cta-arrow-active.svg`} width="36" height="36" alt="" />
        </span>
      </a>
    </section>
  );
}
