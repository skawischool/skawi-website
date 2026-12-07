import { useEffect, useRef, useState } from 'react';
import './Benefits.css';

const copy = {
  UA: {
    heading: 'Навчання, створене для тебе', quote: '«Ми віримо в людей»', signature: 'Філософія SKAWI',
    intro: 'Кожен здатен опанувати польську мову. Важливо знайти свій шлях, отримати належну підтримку та мати можливість рухатися до власної мети.', motto: '«У тебе все вийде»',
    cards: [
      ['Гнучкий графік', 'Обирай зручний час для вивчення польської,\nпоєднуючи заняття з роботою та особистим життям.'],
      ['Сучасна програма', 'Вивчай живу польську через актуальні теми,\nпрактичні завдання та повсякденні ситуації.'],
      ['Обирай свій формат', 'Навчайся онлайн, у школі або індивідуально —\nвідповідно до твоїх цілей та ритму життя.'],
      ['Зручне розташування', 'Навчайся у Лодзі на ul. Łagiewnicka 54/56 —\nсюди легко дістатися громадським транспортом.'],
    ],
  },
  RU: {
    heading: 'Обучение, созданное для тебя', quote: '«Мы верим в людей»', signature: 'Философия SKAWI',
    intro: 'Каждый способен освоить польский язык. Важно найти свой путь, получить необходимую поддержку и иметь возможность двигаться к своей цели.', motto: '«У тебя всё получится»',
    cards: [['Гибкий график', 'Выбирай удобное время для изучения польского,\nсовмещая занятия с работой и личной жизнью.'], ['Современная программа', 'Изучай живой польский через актуальные темы,\nпрактические задания и повседневные ситуации.'], ['Выбирай свой формат', 'Учись онлайн, в школе или индивидуально —\nв формате под твои цели и ритм жизни.'], ['Удобное расположение', 'Учись в Лодзи по адресу ul. Łagiewnicka 54/56 —\nсюда легко добраться общественным транспортом.']],
  },
  EN: {
    heading: 'Learning designed for you', quote: '“We believe in people”', signature: 'SKAWI philosophy',
    intro: 'Everyone can learn Polish. What matters is finding your own path, getting the right support and being able to move towards your goal.', motto: '“You can do it”',
    cards: [['Flexible schedule', 'Choose a convenient time to learn Polish,\nwith lessons that fit your work and personal life.'], ['Modern programme', 'Learn everyday Polish through relevant topics,\npractical exercises and situations from real life.'], ['Choose your format', 'Study online, at school or in one-to-one lessons —\nin a format that suits your goals and lifestyle.'], ['Convenient location', 'Join us in Łódź at ul. Łagiewnicka 54/56,\nwith easy access to the school by public transport.']],
  },
  PL: {
    heading: 'Nauka stworzona dla Ciebie', quote: '„Wierzymy w ludzi”', signature: 'Filozofia SKAWI',
    intro: 'Każdy może opanować język polski. Ważne jest, aby znaleźć własną drogę, otrzymać odpowiednie wsparcie i móc dążyć do swojego celu.', motto: '„Dasz sobie radę”',
    cards: [['Elastyczny grafik', 'Wybierz dogodny dla siebie czas na naukę polskiego,\nłącząc zajęcia z pracą i swoim życiem prywatnym.'], ['Nowoczesny program', 'Ucz się żywego polskiego poprzez aktualne tematy,\npraktyczne zadania i codzienne sytuacje.'], ['Wybierz swój format', 'Ucz się online, w szkole lub indywidualnie —\nw formie dopasowanej do Twoich celów i rytmu życia.'], ['Dogodna lokalizacja', 'Ucz się w Łodzi przy ul. Łagiewnickiej 54/56,\nz łatwym dojazdem do szkoły komunikacją miejską.']],
  },
  SP: {
    heading: 'Aprendizaje pensado para ti', quote: '«Creemos en las personas»', signature: 'Filosofía SKAWI',
    intro: 'Todos pueden aprender polaco. Lo importante es encontrar tu propio camino, recibir el apoyo adecuado y poder avanzar hacia tu objetivo.', motto: '«Tú puedes lograrlo»',
    cards: [['Horario flexible', 'Elige un horario cómodo para aprender polaco,\ncompatible con tu trabajo y tu vida personal.'], ['Programa moderno', 'Aprende polaco cotidiano con temas actuales,\nejercicios prácticos y situaciones de la vida real.'], ['Elige tu formato', 'Estudia en línea, en la escuela o individualmente,\na tu ritmo y según tus objetivos.'], ['Ubicación conveniente', 'Aprende polaco en Łódź, en ul. Łagiewnicka 54/56,\ncon fácil acceso en transporte público.']],
  },
};
const mobileDescriptionLines = {
  "UA": [
    [
      "Обирай зручний час для вивчення",
      "польської, поєднуючи заняття з",
      "роботою та особистим життям."
    ],
    [
      "Вивчай живу польську через",
      "актуальні теми, практичні завдання",
      "та повсякденні ситуації."
    ],
    [
      "Навчайся онлайн, у школі або",
      "індивідуально — відповідно до",
      "твоїх цілей та ритму життя."
    ],
    [
      "Навчайся у Лодзі на ul. Łagiewnicka",
      "54/56 — сюди легко дістатися",
      "громадським транспортом."
    ]
  ],
  "RU": [
    [
      "Выбирай удобное время для изучения",
      "польского, совмещая занятия",
      "с работой и личной жизнью."
    ],
    [
      "Изучай живой польский через",
      "актуальные темы, практические",
      "задания и повседневные ситуации."
    ],
    [
      "Учись онлайн, в школе или",
      "индивидуально — в формате под",
      "твои цели и ритм жизни."
    ],
    [
      "Учись в Лодзи по адресу",
      "ul. Łagiewnicka 54/56 — сюда легко",
      "добраться общественным транспортом."
    ]
  ],
  "EN": [
    [
      "Choose a convenient time to learn",
      "Polish, with lessons that fit your",
      "work and personal life."
    ],
    [
      "Learn everyday Polish through",
      "relevant topics, practical exercises",
      "and situations from real life."
    ],
    [
      "Study online, at school or in",
      "one-to-one lessons — in a format",
      "that suits your goals and lifestyle."
    ],
    [
      "Join us in Łódź at ul. Łagiewnicka",
      "54/56, with easy access to the",
      "school by public transport."
    ]
  ],
  "PL": [
    [
      "Wybierz dogodny dla siebie czas",
      "na naukę polskiego, łącząc zajęcia",
      "z pracą i swoim życiem prywatnym."
    ],
    [
      "Ucz się żywego polskiego poprzez",
      "aktualne tematy, praktyczne zadania",
      "i codzienne sytuacje."
    ],
    [
      "Ucz się online, w szkole lub",
      "indywidualnie — w formie dopasowanej",
      "do Twoich celów i rytmu życia."
    ],
    [
      "Ucz się w Łodzi przy ul. Łagiewnickiej",
      "54/56, z łatwym dojazdem do szkoły",
      "komunikacją miejską."
    ]
  ],
  "SP": [
    [
      "Elige un horario cómodo para",
      "aprender polaco, compatible con",
      "tu trabajo y tu vida personal."
    ],
    [
      "Aprende polaco cotidiano con temas",
      "actuales, ejercicios prácticos",
      "y situaciones de la vida real."
    ],
    [
      "Estudia en línea, en la escuela",
      "o individualmente, a tu ritmo",
      "y según tus objetivos."
    ],
    [
      "Aprende polaco en Łódź, en",
      "ul. Łagiewnicka 54/56, con fácil",
      "acceso en transporte público."
    ]
  ]
};
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const ease = t => t * t * (3 - 2 * t);
const number = i => String(i + 1).padStart(2, '0');
const photo = import.meta.env.BASE_URL + 'images/Benefits-Content%20v.2.webp';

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
                    <p><span className="benefits__description-original">{description.split('\n')[0]}<br className="benefits__description-break" />{' '}{description.split('\n')[1]}</span><span className="benefits__description-mobile">{(mobileDescriptionLines[language] ?? mobileDescriptionLines.UA)[i].map((line,j)=><span key={j}>{line}{j<2?' ':''}</span>)}</span></p>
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
