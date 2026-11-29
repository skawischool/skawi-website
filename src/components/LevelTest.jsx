import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Action, Option, loadTurnstile } from './ApplicationForm.jsx';
import { questions } from '../data/testQuestions.js';
import { testCopy } from '../data/testCopy.js';
import './LevelTest.css';

const endpoint = 'https://skawi-mail.skawischool.workers.dev/';
const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAAGXVBWsBjAhCKqJq';
const levels = ['A1-A2', 'B1-B2', 'C1'];
const times = ['15–25', '20–30', '10–20'];
const letters = ['A', 'B', 'C', 'D'];
const pad = n => String(n).padStart(2, '0');

function Topline({ c, title, children }) {
  return <div className={"level-test__topline" + (children ? " level-test__topline--closable" : "")}>
    <span>{title}</span>
    <div className="level-test__quote">
      <span>{c.quote}</span>
      <i aria-hidden="true" />
      <em>{c.author}</em>
    </div>
    {children}
  </div>;
}

export function TestSection({ language, onStart }) {
  const c = testCopy[language] || testCopy.UA;
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = section.querySelector('.level-test__cards');
    const cards = [...grid.querySelectorAll('.level-test__card')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    let navigation = false;
    let revealed = false;
    const showAll = () => cards.forEach(card => {
      card.classList.remove('is-scroll-pending', 'is-scroll-visible');
    });
    const prepare = () => {
      if (motion.matches) return;
      navigation = true;
      section.classList.remove('is-navigation-reveal');
      section.classList.add('is-navigation-pending');
      showAll();
    };
    const reveal = () => {
      if (motion.matches) return;
      navigation = false;
      revealed = true;
      observer?.disconnect();
      section.classList.remove('is-navigation-pending');
      section.classList.add('is-navigation-reveal');
    };
    const finish = event => {
      if (event.animationName === 'test-navigation-card' && event.target === cards[cards.length - 1]) {
        section.classList.remove('is-navigation-reveal');
      }
    };
    const init = () => {
      observer?.disconnect();
      section.classList.remove('is-navigation-pending', 'is-navigation-reveal');
      showAll();
      navigation = false;
      if (motion.matches || !('IntersectionObserver' in window) || revealed) return;
      cards.forEach(card => card.classList.add('is-scroll-pending'));
      observer = new IntersectionObserver(entries => {
        if (navigation) return;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-scroll-visible');
          entry.target.classList.remove('is-scroll-pending');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.15 });
      cards.forEach(card => observer.observe(card));
    };
    section.addEventListener('test:prepare-navigation', prepare);
    section.addEventListener('test:reveal-navigation', reveal);
    section.addEventListener('animationend', finish);
    motion.addEventListener('change', init);
    init();
    return () => {
      observer?.disconnect();
      section.removeEventListener('test:prepare-navigation', prepare);
      section.removeEventListener('test:reveal-navigation', reveal);
      section.removeEventListener('animationend', finish);
      motion.removeEventListener('change', init);
      showAll();
      section.classList.remove('is-navigation-pending', 'is-navigation-reveal');
    };
  }, []);

  return <section ref={sectionRef} id="test" className="level-test-section" aria-label={c.title}>
    <Topline c={c} title={c.title} />
    <div className="level-test__cards">
      {levels.map((id, i) => <article className="level-test__card" key={id}>
        <h3>{id.replace('-', '–')}</h3>
        <p className="level-test__level-name">{[c.basic, c.intermediate, c.advanced][i]}</p>
        <div className="level-test__line" />
        <div className="level-test__meta">
          <span>{questions[id].length} {c.questions}</span>
          <span>{times[i]} {c.minutes}</span>
        </div>
        <Action label={c.start} wide="application__action--return" onClick={() => onStart(id)} />
      </article>)}
    </div>
  </section>;
}

export default function LevelTest({ testId, language, closing, onClose }) {
  const c = testCopy[language] || testCopy.UA;
  const list = questions[testId];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(list.length).fill(null));
  const [stage, setStage] = useState('question');
  const [result, setResult] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const root = useRef(null);
  const heading = useRef(null);
  const challenge = useRef(null);
  const pending = useRef(false);
  const alive = useRef(true);
  const widget = useRef(null);
  const timer = useRef(null);
  const abort = useRef(null);

  function cleanup() {
    clearTimeout(timer.current);
    if (widget.current !== null) {
      window.turnstile?.remove(widget.current);
      widget.current = null;
    }
  }

  useEffect(() => {
    alive.current = true;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      alive.current = false;
      pending.current = false;
      abort.current?.abort();
      cleanup();
      document.body.style.overflow = old;
    };
  }, []);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    root.current?.scrollTo(0, 0);
  }, [index, stage]);

  function close() {
    if (pending.current || closing) return;
    if (stage === 'success') onClose(true);
    else if (window.confirm(c.leave)) onClose(false);
  }

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'Tab') {
        const items = [...root.current.querySelectorAll('button:not(:disabled), input:not(:disabled), iframe')].filter(el => el.getClientRects().length);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === heading.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [stage, busy, closing, c, onClose]);

  function fail() {
    if (!alive.current || !pending.current) return;
    pending.current = false;
    cleanup();
    setBusy(false);
    setError(c.error);
  }

  async function request(type) {
    if (pending.current || closing) return;
    if (location.hostname !== 'skawischool.github.io') {
      setError(c.local);
      return;
    }
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      const ts = await loadTurnstile();
      if (!alive.current || !pending.current) return;
      widget.current = ts.render(challenge.current, {
        sitekey,
        action: type,
        execution: 'execute',
        appearance: 'interaction-only',
        'error-callback': fail,
        'expired-callback': fail,
        'timeout-callback': fail,
        callback: async token => {
          if (!pending.current || !alive.current) return;
          clearTimeout(timer.current);
          abort.current = new AbortController();
          timer.current = setTimeout(() => abort.current.abort(), 25000);
          try {
            const response = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: abort.current.signal,
              body: JSON.stringify({
                type, token, level: testId, answers, language,
                ...(type === 'test' ? { name: name.trim(), phone: phone.trim() } : {})
              })
            });
            const data = await response.json();
            if (!response.ok || !data.success || !data.result) throw new Error('Request failed');
            if (!alive.current || !pending.current) return;
            pending.current = false;
            cleanup();
            setBusy(false);
            setResult(data.result);
            setStage(type === 'test_score' ? 'result' : 'success');
          } catch {
            fail();
          }
        }
      });
      timer.current = setTimeout(fail, 120000);
      ts.execute(widget.current);
    } catch {
      fail();
    }
  }

  function next() {
    if (!answers[index] || pending.current) return;
    setError('');
    if (index === list.length - 1) request('test_score');
    else setIndex(i => i + 1);
  }

  function submit() {
    if (!name.trim() || phone.replace(/\D/g, '').length < 7) {
      setError(c.invalid);
      return;
    }
    request('test');
  }

  const estimated = result?.estimatedLevel?.replace(/^Нижче /, c.below + ' ');
  return createPortal(
    <div ref={root} role="dialog" aria-modal="true" aria-label={c.title} data-lenis-prevent className={'level-test-modal level-test-modal--' + stage + (closing && stage !== 'success' ? ' is-closing' : '')}>
      {stage === 'success' ? <div className="level-test__topline level-test__success-top"><span>{c.sent}</span><span>{c.done}</span></div> :
        <Topline c={c} title={stage === 'result' ? c.completed : c.title}>
          <button className="level-test__close" type="button" disabled={busy || closing} onClick={close} aria-label={c.close}><svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect width="28" height="28" rx="14" fill="#023536"/><path d="M15.7279 14.3137L20.6777 9.36396L19.2635 7.94975L14.3137 12.8995L9.36397 7.94976L7.94976 9.36396L12.8995 14.3137L7.94976 19.2635L9.36397 20.6777L14.3137 15.7279L19.2635 20.6777L20.6777 19.2635L15.7279 14.3137Z" fill="#F6FFFC"/></svg></button>
        </Topline>}
      {stage === 'question' && <>
        <div className="level-test__progress" aria-label={pad(index + 1) + ' / ' + list.length}>
          <span>{pad(index + 1)}</span>
          <div className="level-test__segments" aria-hidden="true">
            <span className="is-filled" style={{ width: `${(index + 1) / list.length * 100}%` }} />
          </div>
          <span>{list.length}</span>
        </div>
        <div className="level-test__question-panel">
          <div key={index} className="level-test__question-content" lang="pl">
            <h2 ref={heading} tabIndex={-1}>{index + 1}. {list[index].question}</h2>
            <div className="level-test__options" role="radiogroup" aria-label={list[index].question}>
              {list[index].options.map((option, i) => <Option key={i} name="test-answer" label={letters[i] + ') ' + option} checked={answers[index] === letters[i]} onChange={() => { if (!pending.current) setAnswers(old => old.map((a, n) => n === index ? letters[i] : a)); }} />)}
            </div>
          </div>
        </div>
        <div className="level-test__actions">
          {index > 0 && <Action back label={c.back} disabled={busy || closing} onClick={() => { setError(''); setIndex(i => i - 1); }} />}
          <Action outline wide={index === list.length - 1 ? 'level-test__finish' : ''} label={busy ? c.busy : index === list.length - 1 ? c.finish : c.next} disabled={!answers[index] || busy || closing} onClick={next} />
        </div>
      </>}
      {stage === 'result' && <div className="level-test__result-grid">
        <section className="level-test__score">
          <div className="level-test__score-head"><h2 ref={heading} tabIndex={-1}>{c.result}</h2><span>{result.correct}/{result.total}</span></div>
          <div className="level-test__score-progress">
            <div className="level-test__score-track"><span style={{ width: result.percentage + '%' }} /></div>
            <p>{result.percentage}% {c.correct}</p>
          </div>
          <h3>{c.estimated} {estimated}</h3>
        </section>
        <form id="level-test-contact" className="level-test__contact" onSubmit={e => { e.preventDefault(); submit(); }}>
          <p>{c.contact}</p>
          <label>{c.name}*<input required autoComplete="name" maxLength={120} placeholder={c.namePlaceholder} value={name} disabled={busy} onChange={e => setName(e.target.value)} /></label>
          <label>{c.phone}*<input required type="tel" autoComplete="tel" maxLength={40} placeholder="+48 000 000 000" value={phone} disabled={busy} onChange={e => setPhone(e.target.value)} /></label>
          <small>{c.notice}</small>
        </form>
      </div>}
      {stage === 'result' && <div className="level-test__actions"><Action wide="application__action--return" label={busy ? c.busy : c.send} disabled={busy || closing} onClick={submit} /></div>}
      {stage === 'success' && <>
        <section className="level-test__success">
          <h2 ref={heading} tabIndex={-1}>{c.thanks}</h2>
          <p>{c.received}</p>
          <h3>{c.seeYou}</h3>
        </section>
        <div className="level-test__actions"><Action wide="application__action--return" label={c.return} disabled={closing} onClick={() => onClose(true)} /></div>
      </>}
      <div className="level-test__feedback">
        {error && <p role="alert">{error}</p>}
        <div ref={challenge} />
      </div>
    </div>, document.body
  );
}
