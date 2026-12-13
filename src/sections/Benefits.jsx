import { useRef, useState } from 'react';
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
  const [active, setActive] = useState(0);
  const gesture = useRef(null);
  const labels = ({UA:['Попередня перевага','Наступна перевага'],PL:['Poprzednia zaleta','Następna zaleta'],EN:['Previous benefit','Next benefit'],SP:['Ventaja anterior','Siguiente ventaja'],RU:['Предыдущее преимущество','Следующее преимущество']})[language] ?? ['Попередня перевага','Наступна перевага'];
  const last = data.cards.length - 1;
  const choose = index => setActive(Math.max(0, Math.min(last, index)));
  const step = direction => setActive(index => Math.max(0, Math.min(last, index + direction)));
  const pointerDown = event => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    gesture.current = {id:event.pointerId,x:event.clientX,y:event.clientY};
    if (event.pointerType === 'mouse') event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerEnd = event => {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
  };
  const wheelGesture = useRef({time:0,total:0,locked:false});
  const onWheel = event => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) && !event.shiftKey) return;
    event.stopPropagation();
    const now = performance.now(), state = wheelGesture.current;
    if (now - state.time > 180) {state.total=0;state.locked=false;}
    state.time=now;
    if (state.locked) return;
    state.total += (event.deltaX || event.deltaY) * (event.deltaMode === 1 ? 16 : 1);
    if (Math.abs(state.total) >= 45) {step(state.total > 0 ? 1 : -1);state.locked=true;}
  };

  return (
    <section className="benefits-scroll" id="benefits" aria-labelledby="benefits-heading">
      <div className="benefits">
        <div className="benefits__upper">
          <div className="benefits__left">
            <img className="benefits__photo" src={photo} alt="" loading="lazy" decoding="async" />
            <h2 className="benefits__heading" id="benefits-heading">{data.heading}</h2>
            <div className="benefits__deck">
              <div className="benefits__card-surface" aria-hidden="true">
                <img className="benefits__card-photo" src={photo} alt="" loading="lazy" decoding="async" />
                <div className="benefits__card-tint" />
              </div>
              <div className="benefits__copy-window" role="region" aria-roledescription="carousel" aria-label={data.heading} tabIndex={0} onPointerDown={pointerDown} onPointerUp={pointerEnd} onPointerCancel={() => {gesture.current=null;}} onWheel={onWheel} onKeyDown={event => {if (event.key === "ArrowRight" || event.key === "ArrowLeft") {event.preventDefault();step(event.key === "ArrowRight" ? 1 : -1);}}}>
                {data.cards.map(([title, description], i) => (
                  <article key={i} className={`benefits__card ${i === active ? "is-active" : ""}`} aria-hidden={i !== active} inert={i !== active}>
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
          <div className="benefits__controls">
          <button type="button" className="benefits__arrow" aria-label={labels[0]} disabled={active === 0} onClick={() => step(-1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <div className="benefits__pagination" aria-label={number(active) + " / " + number(last)}>
            <span>{number(active)}</span>
            <div className="benefits__segments">{data.cards.map(([title], i) => <button key={i} type="button" aria-label={title} aria-current={i === active ? "true" : undefined} onClick={() => choose(i)} className={i <= active ? "is-filled" : ""} />)}</div>
            <span>{number(last)}</span>
          </div>
          <button type="button" className="benefits__arrow" aria-label={labels[1]} disabled={active === last} onClick={() => step(1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          </div>
          <p className="benefits__motto">{data.motto}</p>
        </div>
      </div>
    </section>
  );
}
