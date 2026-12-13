import { useEffect, useRef, useState } from 'react';
import './Team.css';

const teachers = [
  {
    image: 'Teacher-Photo-Nazar.webp',
    name: 'Назар',
    role: 'Бакалавр польської філології  ·  4 роки досвіду викладання',
    description: 'Допомагає впевнено говорити польською в щоденних ситуаціях. Жива мова, практична лексика та навчання у твоєму темпі.',
    quote: '«Хто не знає іноземних мов, той нічого не знає про свою власну мову».',
    author: '— Йоганн Вольфганг фон Гете',
  },
  {
    image: 'Teacher-Photo-Victoria.webp',
    name: 'Вікторія',
    role: 'Засновниця SKAWI  ·  магістр  ·  9 років досвіду викладання',
    description: 'Поєднує викладання з освітньою психологією, допомагає зрозуміти складне та застосовувати знання у спілкуванні.',
    quote: '«Освіта — це природний процес, що розвивається в самій людині».',
    author: '— Марія Монтессорі',
  },
  {
    image: 'Teacher-Photo-Ruslana.webp',
    name: 'Руслана',
    role: 'Магістр польської філології  ·  5 років досвіду викладання',
    description: 'Створює комфортну атмосферу навчання, допомагає учням повірити у власні сили й відкривати нові можливості польської мови.',
    quote: '«Освіта — найпотужніша зброя, якою можна змінити світ».',
    author: '— Нельсон Мандела',
  },
];

const translations = {
  UA: {
    heading: 'наша команда',
    slogan: '«У КОЖНОГО СВІЙ ПІДХІД, АЛЕ СПІЛЬНА СПРАВА»',
    teachers,
  },
  PL: {
    heading: 'nasz zespół',
    slogan: '„KAŻDY MA WŁASNE PODEJŚCIE, ALE ŁĄCZY NAS WSPÓLNY CEL”',
    teachers: [
      { name: 'Nazar', role: 'Licencjat z filologii polskiej  ·  4 lata doświadczenia w nauczaniu', description: 'Pomaga swobodnie mówić po polsku na co dzień. Stawia na żywy język, praktyczne słownictwo i naukę w komfortowym tempie.', quote: '„Kto nie zna języków obcych, nie wie nic o własnym języku”.', author: '— Johann Wolfgang von Goethe' },
      { name: 'Wiktoria', role: 'Założycielka SKAWI  ·  magister  ·  9 lat doświadczenia w nauczaniu', description: 'Łączy nauczanie z psychologią edukacji, ułatwia zrozumienie trudnych zagadnień i wykorzystanie wiedzy w rozmowie.', quote: '„Edukacja jest naturalnym procesem, który rozwija się w człowieku”.', author: '— Maria Montessori' },
      { name: 'Rusłana', role: 'Magister filologii polskiej  ·  5 lat doświadczenia w nauczaniu', description: 'Tworzy przyjazną atmosferę nauki, wzmacnia pewność siebie uczniów i pomaga odkrywać możliwości, jakie daje język polski.', quote: '„Edukacja to najpotężniejsza broń, za pomocą której można zmienić świat”.', author: '— Nelson Mandela' },
    ],
  },
  EN: {
    heading: 'our team',
    slogan: '“DIFFERENT APPROACHES, ONE SHARED PURPOSE”',
    teachers: [
      { name: 'Nazar', role: 'BA in Polish Philology  ·  4 years of teaching experience', description: 'Helps students speak Polish confidently in daily life through real conversations, practical vocabulary and lessons at their own pace.', quote: '“He who knows no foreign languages knows nothing of his own language.”', author: '— Johann Wolfgang von Goethe' },
      { name: 'Victoria', role: 'SKAWI founder  ·  Master’s degree  ·  9 years of teaching experience', description: 'Combines teaching with educational psychology to make complex topics easier and build confidence in everyday communication.', quote: '“Education is a natural process carried out by the individual.”', author: '— Maria Montessori' },
      { name: 'Ruslana', role: 'MA in Polish Philology  ·  5 years of teaching experience', description: 'Creates a welcoming learning environment, builds students’ confidence and helps them discover new possibilities through Polish.', quote: '“Education is the most powerful weapon you can use to change the world.”', author: '— Nelson Mandela' },
    ],
  },
  SP: {
    heading: 'nuestro equipo',
    slogan: '«CADA UNO TIENE SU ENFOQUE, PERO COMPARTIMOS UN PROPÓSITO»',
    teachers: [
      { name: 'Nazar', role: 'Grado en Filología Polaca  ·  4 años de experiencia docente', description: 'Ayuda a hablar polaco con confianza en el día a día mediante conversaciones reales, vocabulario práctico y clases a tu ritmo.', quote: '«Quien no conoce lenguas extranjeras no sabe nada de su propia lengua».', author: '— Johann Wolfgang von Goethe' },
      { name: 'Victoria', role: 'Fundadora de SKAWI  ·  máster  ·  9 años de experiencia docente', description: 'Combina la enseñanza con la psicología educativa para facilitar la comprensión y aplicar lo aprendido al comunicarse.', quote: '«La educación es un proceso natural que se desarrolla en cada persona».', author: '— María Montessori' },
      { name: 'Ruslana', role: 'Máster en Filología Polaca  ·  5 años de experiencia docente', description: 'Crea un ambiente de aprendizaje acogedor, refuerza la confianza de sus alumnos y les ayuda a descubrir nuevas posibilidades con el polaco.', quote: '«La educación es el arma más poderosa para cambiar el mundo».', author: '— Nelson Mandela' },
    ],
  },
  RU: {
    heading: 'наша команда',
    slogan: '«У КАЖДОГО СВОЙ ПОДХОД, НО ОБЩЕЕ ДЕЛО»',
    teachers: [
      { name: 'Назар', role: 'Бакалавр польской филологии  ·  4 года опыта преподавания', description: 'Помогает уверенно говорить по-польски в обычных ситуациях. Живой язык, практическая лексика и занятия в твоём темпе.', quote: '«Кто не знает иностранных языков, тот ничего не знает о своём собственном языке».', author: '— Иоганн Вольфганг фон Гёте' },
      { name: 'Виктория', role: 'Основательница SKAWI  ·  магистр  ·  9 лет опыта преподавания', description: 'Совмещает преподавание с педагогической психологией, помогает понимать сложное и уверенно применять знания в общении.', quote: '«Образование — естественный процесс, развивающийся в самом человеке».', author: '— Мария Монтессори' },
      { name: 'Руслана', role: 'Магистр польской филологии  ·  5 лет опыта преподавания', description: 'Создаёт комфортную атмосферу обучения, помогает ученикам поверить в свои силы и открыть новые возможности польского языка.', quote: '«Образование — самое мощное оружие, которым можно изменить мир».', author: '— Нельсон Мандела' },
    ],
  },
};

const pad = (number) => String(number).padStart(2, '0');

export default function Team({ language = 'UA' }) {
  const copy = translations[language] ?? translations.UA;
  const arrowLabels = ({"UA":["Попередній викладач","Наступний викладач"],"PL":["Poprzedni nauczyciel","Następny nauczyciel"],"EN":["Previous teacher","Next teacher"],"SP":["Profesor anterior","Siguiente profesor"],"RU":["Предыдущий преподаватель","Следующий преподаватель"]})[language] ?? ["Попередній викладач","Наступний викладач"];
  const viewportRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const goToTeacher = (index) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const destination = Math.max(0, Math.min(teachers.length - 1, index));
    viewport.scrollTo({
      left: destination * viewport.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let drag = null;
    let frame = 0;
    let width = viewport.clientWidth;
    const update = () => {
      const index = Math.max(0, Math.min(teachers.length - 1, Math.round(viewport.scrollLeft / Math.max(1, viewport.clientWidth))));
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
    };
    const resize = () => {
      if (viewport.clientWidth === width) return;
      width = viewport.clientWidth;
      viewport.scrollTo({ left: activeRef.current * width, behavior: 'instant' });
    };
    const down = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft };
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
      event.preventDefault();
    };
    const move = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      viewport.scrollLeft = drag.left + drag.x - event.clientX;
    };
    const finish = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const delta = drag.x - event.clientX;
      const initial = Math.round(drag.left / Math.max(1, viewport.clientWidth));
      const nearest = Math.round(viewport.scrollLeft / Math.max(1, viewport.clientWidth));
      const destination = Math.abs(delta) > 55 ? (nearest === initial ? initial + Math.sign(delta) : nearest) : nearest;
      drag = null;
      viewport.classList.remove('is-dragging');
      goToTeacher(destination);
    };
    const wheel = (event) => {
      // Horizontal trackpad scrolling and Shift+wheel stay within the carousel.
      // Ordinary vertical scrolling continues down the page.
      if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        event.stopPropagation();
      }
    };
    viewport.addEventListener('scroll', onScroll, { passive: true });
    viewport.addEventListener('pointerdown', down);
    viewport.addEventListener('pointermove', move);
    viewport.addEventListener('pointerup', finish);
    viewport.addEventListener('pointercancel', finish);
    viewport.addEventListener('lostpointercapture', finish);
    viewport.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('scroll', onScroll);
      viewport.removeEventListener('pointerdown', down);
      viewport.removeEventListener('pointermove', move);
      viewport.removeEventListener('pointerup', finish);
      viewport.removeEventListener('pointercancel', finish);
      viewport.removeEventListener('lostpointercapture', finish);
      viewport.removeEventListener('wheel', wheel);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="team-scroll" id="team" aria-label={copy.heading}>
      <div className="team">
        <div className="team__topline">
          <span>{copy.heading}</span>
          <span>{copy.slogan}</span>
        </div>
        <div className="team__viewport" ref={viewportRef} tabIndex={0} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); goToTeacher(activeRef.current + (event.key === "ArrowRight" ? 1 : -1)); } }} role="region" aria-roledescription="carousel" aria-label={copy.heading}>
          <div className="team__track">
            {teachers.map((teacher, i) => {
              const localized = copy.teachers[i];
              return (
                <article className="team__slide" key={teacher.image} aria-hidden={i !== active} inert={i !== active}>
                  <div className="team__photo">
                    <img src={import.meta.env.BASE_URL + 'images/' + teacher.image} alt={localized.name} draggable="false" />
                  </div>
                  <div className="team__details">
                    <h2>{localized.name}</h2>
                    <p className="team__role">{localized.role}</p>
                    <p className="team__description">{localized.description}</p>
                  </div>
                  <figure className="team__quotation">
                    <blockquote>{localized.quote}</blockquote>
                    <figcaption>{localized.author}</figcaption>
                  </figure>
                </article>
              );
            })}
          </div>
        </div>
        <div className="team__controls">
          <button type="button" className="team__arrow team__arrow--prev" aria-label={arrowLabels[0]} disabled={active === 0} onClick={() => goToTeacher(active - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="team__pagination" aria-label={pad(active + 1) + ' / ' + pad(teachers.length)}>
            <span>{pad(active + 1)}</span>
            <div className="team__progress">
              {teachers.map((teacher, i) => (
                <button
                  key={teacher.image}
                  type="button"
                  aria-label={'Slide ' + (i + 1)}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => goToTeacher(i)}
                  className={i <= active ? 'is-current' : ''}
                />
              ))}
            </div>
            <span>{pad(teachers.length)}</span>
          </div>
          <button type="button" className="team__arrow team__arrow--next" aria-label={arrowLabels[1]} disabled={active === teachers.length - 1} onClick={() => goToTeacher(active + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
