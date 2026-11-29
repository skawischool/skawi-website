import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Services.css';

const ukrainianServices = [
  {
    left: 'Знаєш, чого очікувати',
    right: 'Легше впоратися з іспитом',
    title: 'Підготуйся до B1.',
    description: 'Складай іспит упевнено.',
    benefits: [
      'Мінігрупи до 6 осіб — підготовка до B1',
      'Формат іспиту — розбір типових завдань',
      'Підтримка — від першого заняття до іспиту',
      'Успіхи учнів — складені іспити B1/B2',
    ],
  },
  {
    left: 'Слова стають розмовами',
    right: 'А розмови відкривають можливості',
    title: 'Польська для життя та роботи',
    description: 'Розумієш польську, але складно говорити?',
    benefits: [
      'Комплексний курс — польська для життя',
      'Кар’єра — підготовка до співбесід і переговорів',
      'Жива мова — практика щоденного спілкування',
      'Робоче середовище — взаємодія в команді',
    ],
  },
  {
    left: 'Чим ближче знайомишся з Польщею',
    right: 'Тим швидше почуваєшся своїм',
    title: 'Мова та культурна адаптація в Польщі',
    description: 'Адаптуйся до нового життя разом зі SKAWI.',
    benefits: [
      'Мова та культура — знайомство з Польщею',
      'Індивідуальний підхід — навчання під твої цілі',
      'Мовні іспити — підготовка та підтримка',
      'Мовна адаптація — впевненість у спілкуванні',
    ],
  },
  {
    left: 'Тут усе починається з навчання',
    right: 'А продовжується спілкуванням',
    title: 'Більше ніж навчання',
    description: 'Відкривай більше можливостей зі SKAWI.',
    benefits: [
      'Клуб «Кайзерка» — безоплатна мовна практика.',
      'Бібліотечка SKAWI — книжки різними мовами.',
      'Нейробіка — розвиток уваги та мислення.',
      'Дитячі заняття — вивчення мови через гру.',
    ],
  },
];


// Only text changes with the selected language; original CSS and animations are shared.
const serviceTranslations = {
  "PL": {
    "eyebrow": "Kierunki nauki",
    "quote": "„Granice mojego języka oznaczają granice mojego świata”",
    "author": "— Ludwig Wittgenstein",
    "services": [
      {
        "left": "Wiesz, czego się spodziewać",
        "right": "Łatwiej zdać egzamin",
        "title": "Przygotuj się do B1.",
        "description": "Podejdź do egzaminu z pewnością siebie.",
        "benefits": [
          "Minigrupy do 6 osób — przygotowanie do B1",
          "Format egzaminu — omówienie typowych zadań",
          "Wsparcie — od pierwszych zajęć do egzaminu",
          "Sukcesy uczniów — zdane egzaminy B1/B2"
        ]
      },
      {
        "left": "Słowa stają się rozmowami",
        "right": "A rozmowy otwierają możliwości",
        "title": "Polski do życia i pracy",
        "description": "Rozumiesz polski, ale trudno Ci mówić?",
        "benefits": [
          "Kompleksowy kurs — polski do życia",
          "Kariera — przygotowanie do rozmów o pracę i negocjacji",
          "Żywy język — praktyka codziennej komunikacji",
          "Środowisko pracy — współpraca w zespole"
        ]
      },
      {
        "left": "Im lepiej poznajesz Polskę",
        "right": "Tym szybciej czujesz się jak u siebie",
        "title": "Język i adaptacja kulturowa w Polsce",
        "description": "Odnajdź się w nowym życiu ze SKAWI.",
        "benefits": [
          "Język i kultura — poznawanie Polski",
          "Indywidualne podejście — nauka pod Twoje cele",
          "Egzaminy językowe — przygotowanie i wsparcie",
          "Adaptacja językowa — pewność w komunikacji"
        ]
      },
      {
        "left": "Tu wszystko zaczyna się od nauki",
        "right": "A trwa dalej dzięki rozmowom",
        "title": "Więcej niż nauka",
        "description": "Odkrywaj więcej możliwości ze SKAWI.",
        "benefits": [
          "Klub „Kajzerka” — bezpłatna praktyka językowa.",
          "Biblioteczka SKAWI — książki w różnych językach.",
          "Neurobik — rozwój uwagi i myślenia.",
          "Zajęcia dla dzieci — nauka języka przez zabawę."
        ]
      }
    ]
  },
  "EN": {
    "eyebrow": "Learning paths",
    "quote": "“The limits of my language mean the limits of my world”",
    "author": "— Ludwig Wittgenstein",
    "services": [
      {
        "left": "Know what to expect",
        "right": "Make the exam easier",
        "title": "Get ready for B1.",
        "description": "Take your exam with confidence.",
        "benefits": [
          "Small groups of up to 6 — B1 preparation",
          "Exam format — review of typical tasks",
          "Support — from your first lesson to exam day",
          "Student success — passed B1/B2 exams"
        ]
      },
      {
        "left": "Words become conversations",
        "right": "And conversations open doors",
        "title": "Polish for life and work",
        "description": "Understand Polish but find speaking difficult?",
        "benefits": [
          "Comprehensive course — Polish for life",
          "Career — preparation for interviews and negotiations",
          "Living language — everyday communication practice",
          "Workplace — communication within your team"
        ]
      },
      {
        "left": "The more you discover Poland",
        "right": "The sooner you feel at home",
        "title": "Language and cultural adaptation in Poland",
        "description": "Settle into your new life with SKAWI.",
        "benefits": [
          "Language and culture — discovering Poland",
          "Individual approach — learning tailored to your goals",
          "Language exams — preparation and support",
          "Language adaptation — confidence in communication"
        ]
      },
      {
        "left": "It all begins with learning",
        "right": "And continues with conversation",
        "title": "More than learning",
        "description": "Discover more opportunities with SKAWI.",
        "benefits": [
          "Kajzerka Club — free language practice.",
          "SKAWI library — books in different languages.",
          "Neurobics — develop focus and thinking skills.",
          "Kids’ classes — language learning through play."
        ]
      }
    ]
  },
  "SP": {
    "eyebrow": "Programas de aprendizaje",
    "quote": "«Los límites de mi lenguaje son los límites de mi mundo»",
    "author": "— Ludwig Wittgenstein",
    "services": [
      {
        "left": "Sabes qué esperar",
        "right": "El examen resulta más fácil",
        "title": "Prepárate para el B1.",
        "description": "Haz el examen con confianza.",
        "benefits": [
          "Grupos de hasta 6 — preparación para el B1",
          "Formato del examen — repaso de tareas típicas",
          "Apoyo — desde la primera clase hasta el examen",
          "Logros de alumnos — exámenes B1/B2 aprobados"
        ]
      },
      {
        "left": "Las palabras se vuelven conversaciones",
        "right": "Y las conversaciones abren oportunidades",
        "title": "Polaco para la vida y el trabajo",
        "description": "¿Entiendes polaco, pero te cuesta hablar?",
        "benefits": [
          "Curso integral — polaco para la vida",
          "Carrera — preparación para entrevistas y negociaciones",
          "Idioma vivo — práctica de la comunicación diaria",
          "Entorno laboral — colaboración en equipo"
        ]
      },
      {
        "left": "Cuanto más conoces Polonia",
        "right": "Antes te sientes como en casa",
        "title": "Idioma y adaptación cultural en Polonia",
        "description": "Adáptate a tu nueva vida con SKAWI.",
        "benefits": [
          "Idioma y cultura — descubrir Polonia",
          "Enfoque individual — aprendizaje según tus metas",
          "Exámenes de idiomas — preparación y apoyo",
          "Adaptación lingüística — confianza al comunicarte"
        ]
      },
      {
        "left": "Todo empieza con el aprendizaje",
        "right": "Y continúa con las conversaciones",
        "title": "Más que aprender",
        "description": "Descubre más oportunidades con SKAWI.",
        "benefits": [
          "Club «Kajzerka»: práctica lingüística gratuita.",
          "Biblioteca SKAWI: libros en distintos idiomas.",
          "Neuróbica: desarrollo de atención y pensamiento.",
          "Clases infantiles: aprender idiomas jugando."
        ]
      }
    ]
  },
  "RU": {
    "eyebrow": "Направления обучения",
    "quote": "«Границы моего языка означают границы моего мира»",
    "author": "— Людвиг Витгенштейн",
    "services": [
      {
        "left": "Знаешь, чего ожидать",
        "right": "Легче справиться с экзаменом",
        "title": "Подготовься к B1.",
        "description": "Сдавай экзамен уверенно.",
        "benefits": [
          "Мини-группы до 6 человек — подготовка к B1",
          "Формат экзамена — разбор типовых заданий",
          "Поддержка — от первого занятия до экзамена",
          "Успехи учеников — сданные экзамены B1/B2"
        ]
      },
      {
        "left": "Слова становятся разговорами",
        "right": "А разговоры открывают возможности",
        "title": "Польский для жизни и работы",
        "description": "Понимаешь польский, но сложно говорить?",
        "benefits": [
          "Комплексный курс — польский для жизни",
          "Карьера — подготовка к собеседованиям и переговорам",
          "Живой язык — практика повседневного общения",
          "Рабочая среда — взаимодействие в команде"
        ]
      },
      {
        "left": "Чем ближе знакомишься с Польшей",
        "right": "Тем быстрее чувствуешь себя своим",
        "title": "Язык и культурная адаптация в Польше",
        "description": "Адаптируйся к новой жизни со SKAWI.",
        "benefits": [
          "Язык и культура — знакомство с Польшей",
          "Индивидуальный подход — обучение под твои цели",
          "Языковые экзамены — подготовка и поддержка",
          "Языковая адаптация — уверенность в общении"
        ]
      },
      {
        "left": "Здесь всё начинается с обучения",
        "right": "А продолжается общением",
        "title": "Больше чем обучение",
        "description": "Открывай новые возможности со SKAWI.",
        "benefits": [
          "Клуб «Кайзерка» — бесплатная языковая практика.",
          "Библиотека SKAWI — книги на разных языках.",
          "Нейробика — развитие внимания и мышления.",
          "Детские занятия — изучение языка через игру."
        ]
      }
    ]
  }
};

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const pad = (n) => String(n).padStart(2, '0');

export default function Services({ language = 'UA' }) {
  const translation = serviceTranslations[language];
  const services = translation?.services ?? ukrainianServices;
  const root = useRef(null);
  const stage = useRef(null);
  const cards = useRef([]);
  const progressRef = useRef(0);
  const painter = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const last = services.length - 1;

  const paint = (progress, noMotion) => {
    // Sequential fades keep different slide copy from ever overlapping.
    // The old slide fades away before the new slide fades in.
    const from = Math.min(last, Math.floor(progress));
    const to = Math.min(last, from + 1);
    const fractional = clamp(progress - from, 0, 1);
    const smooth = (t) => t * t * (3 - 2 * t);
    const outgoing = noMotion
      ? (fractional < .5 ? 1 : 0)
      : 1 - smooth(clamp(fractional / .5, 0, 1));
    const incoming = noMotion
      ? (fractional >= .5 ? 1 : 0)
      : smooth(clamp((fractional - .5) / .5, 0, 1));

    for (let i = 0; i < services.length; i++) {
      const card = cards.current[i];
      if (!card) continue;

      const opacity = from === to
        ? (i === from ? 1 : 0)
        : i === from ? outgoing : i === to ? incoming : 0;
      card.style.opacity = String(opacity);
      card.style.visibility = opacity <= 0 ? 'hidden' : 'visible';
    }

    const nextActive = clamp(Math.round(progress), 0, last);
    if (nextActive !== activeRef.current) {
      activeRef.current = nextActive;
      setActive(nextActive);
    }
  };

  painter.current = paint;
  useLayoutEffect(() => { painter.current(progressRef.current, reduced); }, [reduced]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let raf = 0;
    let previousTime = 0;
    const distance = () => window.innerHeight * .9;
    const target = () => {
      if (!root.current) return 0;
      return clamp(-root.current.getBoundingClientRect().top / Math.max(1, distance()), 0, last);
    };
    const tick = (now) => {
      raf = 0;
      const dt = previousTime ? Math.min(.1, (now - previousTime) / 1000) : 1 / 60;
      previousTime = now;
      const goal = target();
      const rate = 3.6;
      // Lenis already eases the document scroll. Do not apply a second lag
      // on narrower desktops: it makes pinned content appear to judder.
      const desktop1440 = window.matchMedia('(min-width: 1101px) and (max-width: 1550px)').matches;
      const factor = (reduced || desktop1440) ? 1 : 1 - Math.exp(-dt * rate);
      const value = progressRef.current + (goal - progressRef.current) * factor;
      progressRef.current = Math.abs(goal - value) < .0005 ? goal : value;
      painter.current(progressRef.current, reduced);
      if (progressRef.current !== goal) raf = requestAnimationFrame(tick);
      else previousTime = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    progressRef.current = target();
    painter.current(progressRef.current, reduced);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, [last, reduced]);

  useEffect(() => {
    const section = root.current;
    const pinnedStage = stage.current;
    if (!section || !pinnedStage) return;

    // Fixed positioning avoids fractional-pixel movement of sticky text
    // while Lenis eases document scrolling on 1440px desktops.
    const breakpoint = window.matchMedia('(min-width: 1101px) and (max-width: 1550px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!breakpoint.matches) {
        pinnedStage.removeAttribute('data-pin');
        return;
      }

      const rect = section.getBoundingClientRect();
      const next = rect.top >= 0 ? 'before'
        : rect.bottom <= window.innerHeight ? 'after'
        : 'active';
      if (pinnedStage.dataset.pin !== next) pinnedStage.dataset.pin = next;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    breakpoint.addEventListener('change', schedule);

    return () => {
      cancelAnimationFrame(frame);
      pinnedStage.removeAttribute('data-pin');
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      breakpoint.removeEventListener('change', schedule);
    };
  }, []);

  const choose = (index) => {
    if (!root.current) return;
    const sectionStart = window.scrollY + root.current.getBoundingClientRect().top;
    window.scrollTo({ top: sectionStart + index * window.innerHeight * .9 + 1, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section className="services-scroll" id="services" ref={root} aria-label={translation?.eyebrow ?? "Напрями навчання"}>
      <div className="services" ref={stage}>
        <div className="services__eyebrow">{translation?.eyebrow ?? "напрями навчання"}</div>
        <p className="services__quote">{translation?.quote ?? "“межі моєї мови — це межі мого світу”"} <span>{translation?.author ?? "— Людвіг Вітгенштайн"}</span></p>

        <nav className="services__nav services__nav--left" aria-label="Оберіть напрям навчання">
          {services.map((service, i) => (
            <button key={service.left} type="button" className={`services__nav-item ${active === i ? 'is-active' : ''}`} onClick={() => choose(i)} aria-current={active === i ? 'true' : undefined} aria-label={`${service.left}. ${service.right}`}>
              <span className="services__indicator" aria-hidden="true" /><span>{service.left}</span>
            </button>
          ))}
        </nav>

        <div className="services__deck" aria-label="Програми навчання">
          {services.map((service, i) => (
            <article key={service.left} ref={node => { cards.current[i] = node; }} className="services__card" style={{ zIndex: i + 1, visibility: i === 0 ? 'visible' : 'hidden', opacity: i === 0 ? 1 : 0 }} aria-hidden={active !== i} inert={active !== i}>
              <div className="services__card-inner">
                <h2 className="services__title">{service.title}</h2>
                <p className="services__description">{service.description}</p>
                <ul className="services__benefits">
                  {service.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <nav className="services__nav services__nav--right" aria-label="Інші назви напрямів">
          {services.map((service, i) => (
            <button key={service.right} type="button" className={`services__nav-item ${active === i ? 'is-active' : ''}`} onClick={() => choose(i)} aria-current={active === i ? 'true' : undefined} aria-label={`${service.left}. ${service.right}`}>
              <span>{service.right}</span><span className="services__indicator" aria-hidden="true" />
            </button>
          ))}
        </nav>

        <div className="services__pagination" aria-label={`Напрям ${active + 1} із ${services.length}`}>
          <span className="services__page-number">{pad(active + 1)}</span>
          <div className="services__progress" aria-label="Вибір напрямку навчання">
            {services.map((service, i) => (
              <button key={i} type="button"
                aria-label={`Напрям ${i + 1}`}
                aria-current={active === i ? 'true' : undefined}
                className={i <= active ? 'is-current' : ''}
                onClick={() => choose(i)}
              />
            ))}
          </div>
          <span className="services__page-number">{pad(services.length)}</span>
        </div>
      </div>
    </section>
  );
}
