import { useEffect, useRef, useState } from 'react';
import './Benefits.css';

const copy = {
  UA: {
    heading: 'Навчання, створене для тебе', quote: '“Ми віримо в людей”', signature: 'Філософія SKAWI',
    intro: 'Кожен здатен опанувати польську мову. Важливо знайти свій шлях, отримати належну підтримку та мати можливість рухатися до власної мети.', motto: '“У тебе все вийде”',
    cards: [
      ['Гнучкий графік', 'Обирай зручний час для вивчення польської мови,\nлегко поєднуючи заняття з роботою та особистим життям.'],
      ['Сучасна програма', 'Вивчай живу польську мову через актуальні теми,\nпрактичні завдання та ситуації з повсякденного життя.'],
      ['Обирай свій формат', 'Навчайся онлайн, у школі або індивідуально —\nу форматі, що відповідає твоїм цілям та ритму життя.'],
      ['Зручне розташування', 'Навчайся у Лодзі за адресою ul. Łagiewnicka 54/56,\nкуди легко дістатися міським громадським транспортом.'],
    ],
  },
  RU: {
    heading: 'Обучение, созданное для тебя', quote: '«Мы верим в людей»', signature: 'Философия SKAWI',
    intro: 'Каждый способен освоить польский язык. Важно найти свой путь, получить необходимую поддержку и иметь возможность двигаться к своей цели.', motto: '«У тебя всё получится»',
    cards: [['Гибкий график', 'Выбирай удобное время для изучения польского языка,\nлегко совмещая занятия с работой и личной жизнью.'], ['Современная программа', 'Изучай живой польский язык через актуальные темы,\nпрактические задания и ситуации из повседневной жизни.'], ['Выбирай свой формат', 'Учись онлайн, в школе или индивидуально —\nв формате, который подходит твоим целям и ритму жизни.'], ['Удобное расположение', 'Учись в Лодзи по адресу ul. Łagiewnicka 54/56,\nкуда легко добраться на городском общественном транспорте.']],
  },
  EN: {
    heading: 'Learning designed for you', quote: '“We believe in people”', signature: 'SKAWI philosophy',
    intro: 'Everyone can learn Polish. What matters is finding your own path, getting the right support and being able to move towards your goal.', motto: '“You can do it”',
    cards: [['Flexible schedule', 'Choose a convenient time for learning Polish,\nwith lessons that fit around your work and personal life.'], ['Modern programme', 'Learn everyday Polish through relevant topics,\npractical exercises and situations from real life.'], ['Choose your format', 'Study online, at school or with one-to-one lessons —\nin a format that suits your goals and your pace of life.'], ['Convenient location', 'Join us in Łódź at ul. Łagiewnicka 54/56,\nwith easy access to the school by public transport.']],
  },
  PL: {
    heading: 'Nauka stworzona dla Ciebie', quote: '„Wierzymy w ludzi”', signature: 'Filozofia SKAWI',
    intro: 'Każdy może opanować język polski. Ważne jest, aby znaleźć własną drogę, otrzymać odpowiednie wsparcie i móc dążyć do swojego celu.', motto: '„Dasz sobie radę”',
    cards: [['Elastyczny grafik', 'Wybierz dogodny dla siebie czas na naukę polskiego,\nłącząc zajęcia z pracą i swoim życiem prywatnym.'], ['Nowoczesny program', 'Ucz się żywego języka polskiego poprzez aktualne tematy,\npraktyczne zadania i sytuacje z codziennego życia.'], ['Wybierz swój format', 'Ucz się online, w szkole lub na zajęciach indywidualnych —\nw formie dopasowanej do Twoich celów i rytmu życia.'], ['Dogodna lokalizacja', 'Ucz się w Łodzi przy ul. Łagiewnickiej 54/56,\nz łatwym dojazdem do szkoły komunikacją miejską.']],
  },
  SP: {
    heading: 'Aprendizaje pensado para ti', quote: '«Creemos en las personas»', signature: 'Filosofía SKAWI',
    intro: 'Todos pueden aprender polaco. Lo importante es encontrar tu propio camino, recibir el apoyo adecuado y poder avanzar hacia tu objetivo.', motto: '«Tú puedes lograrlo»',
    cards: [['Horario flexible', 'Elige el horario que mejor te venga para aprender polaco,\ncombinando las clases con tu trabajo y tu vida personal.'], ['Programa moderno', 'Aprende el polaco de uso cotidiano con temas actuales,\nejercicios prácticos y situaciones de la vida real.'], ['Elige tu formato', 'Estudia en línea, en la escuela o con clases individuales,\nen un formato adaptado a tus objetivos y ritmo de vida.'], ['Ubicación conveniente', 'Aprende polaco en Łódź, en ul. Łagiewnicka 54/56,\ncon un acceso cómodo a la escuela en transporte público.']],
  },
};
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const ease = t => t * t * (3 - 2 * t);
const number = i => String(i + 1).padStart(2, '0');
const photo = import.meta.env.BASE_URL + 'images/Benefits-Content.webp';

export default function Benefits({ language = 'UA' }) {
  const data = copy[language] ?? copy.UA;
  const root = useRef(null);
  const stage = useRef(null);
  const cards = useRef([]);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = root.current;
    const sticky = stage.current;
    if (!section || !sticky) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    const goal = () => {
      const travel = section.offsetHeight - sticky.offsetHeight;
      if (travel <= 0) return 0;
      // Leave a short hold at the beginning and end of the pinned sequence.
      const fraction = clamp(-section.getBoundingClientRect().top / travel, 0, 1);
      return clamp((fraction - .07) / .86 * 3, 0, 3);
    };
    const paint = p => {
      const index = clamp(Math.round(p), 0, 3);
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = p - i;
        // Move only the copy. The glass and its shadow never move.
        // Use a single visible text group at a time to avoid ghosting.
        const opacity = motion.matches ? Number(i === index) : 1 - ease(clamp(Math.abs(d) / .5, 0, 1));
        const shift = motion.matches ? 0 : -Math.sign(d) * ease(clamp(Math.abs(d) / .5, 0, 1)) * 24;
        el.style.visibility = opacity > 0 ? 'visible' : 'hidden';
        el.style.opacity = String(opacity);
        el.style.transform = 'translate3d(0,' + shift + 'px,0)';
      });
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    };
    const tick = now => {
      frame = 0;
      const target = goal();
      const dt = previous ? Math.min(.05, (now - previous) / 1000) : 1 / 60;
      previous = now;
      const next = motion.matches ? target : progressRef.current + (target - progressRef.current) * (1 - Math.exp(-dt * 12));
      progressRef.current = Math.abs(next - target) < .001 ? target : next;
      paint(progressRef.current);
      if (progressRef.current !== target) frame = requestAnimationFrame(tick);
      else previous = 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    progressRef.current = goal();
    paint(progressRef.current);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    motion.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      motion.removeEventListener('change', wake);
    };
  }, []);

  return (
    <section className="benefits-scroll" id="benefits" ref={root} aria-labelledby="benefits-heading">
      <div className="benefits" ref={stage}>
        <div className="benefits__upper">
          <div className="benefits__left">
            <img className="benefits__photo" src={photo} alt="" loading="lazy" decoding="async" />
            <h2 className="benefits__heading" id="benefits-heading">{data.heading}</h2>
            <div className="benefits__deck">
              <div className="benefits__card-surface" aria-hidden="true">
                <img className="benefits__card-photo" src={photo} alt="" loading="lazy" decoding="async" />
                <div className="benefits__card-tint" />
              </div>
              <div className="benefits__copy-window">
                {data.cards.map(([title, description], i) => (
                  <article key={i} ref={el => { cards.current[i] = el; }} className="benefits__card" aria-hidden={i !== active}>
                    <div className="benefits__card-number">{number(i)}</div>
                    <div className="benefits__card-line" aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description.split('\n')[0]}<br className="benefits__description-break" />{' '}{description.split('\n')[1]}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="benefits__right">
            <div className="benefits__quote"><span>{data.quote}</span><i aria-hidden="true" /><em>{data.signature}</em></div>
            <p className="benefits__intro">{data.intro}</p>
          </div>
        </div>
        <div className="benefits__banner">
          <div className="benefits__pagination" aria-label={number(active) + ' / 04'}>
            <span>{number(active)}</span>
            <div className="benefits__segments" aria-hidden="true">{data.cards.map((_, i) => <i key={i} className={i <= active ? 'is-filled' : ''} />)}</div>
            <span>04</span>
          </div>
          <p className="benefits__motto">{data.motto}</p>
        </div>
      </div>
    </section>
  );
}
