import {useEffect,useRef} from 'react';
import './Pricing.css';

const copy={
 UA:['Обери свій формат навчання','«Твій темп. Твій формат. Твій результат»','Що входить:','Записатися на заняття','год',[
 ['Комплексний','Рівень A1–B2','Польська для щоденного життя.',['Навчання в групах по 5–9 осіб','Практика живого спілкування','Інтерактивні та творчі завдання','Послідовне опанування мовних рівнів']],
 ['Екзаменаційний','Рівень A1–B2','Підготовка до успішного складання іспиту.',['Повний екзаменаційний супровід','Підготовка до всіх частин іспиту','Надаємо навчальні матеріали','Практика екзаменаційних завдань']],
 ['Персональний','Індивідуально','Навчання у твоєму темпі.',['Регулярний аналіз прогресу','Гнучкий графік занять','Постійний зв’язок із викладачем','Персональна програма навчання']]]],
 RU:['Выбери свой формат обучения','«Твой темп. Твой формат. Твой результат»','Что входит:','Записаться на занятия','ч',[
 ['Комплексный','Уровень A1–B2','Польский для повседневной жизни.',['Обучение в группах по 5–9 человек','Практика живого общения','Интерактивные и творческие задания','Последовательное освоение языковых уровней']],
 ['Экзаменационный','Уровень A1–B2','Подготовка к успешной сдаче экзамена.',['Полное экзаменационное сопровождение','Подготовка ко всем частям экзамена','Предоставляем учебные материалы','Практика экзаменационных заданий']],
 ['Персональный','Индивидуально','Обучение в твоём темпе.',['Регулярный анализ прогресса','Гибкий график занятий','Постоянная связь с преподавателем','Персональная программа обучения']]]],
 EN:['Choose your learning format','“Your pace. Your format. Your result”','What’s included:','Book a lesson','h',[
 ['Comprehensive','Level A1–B2','Polish for everyday life.',['Learning in groups of 5–9 people','Real conversation practice','Interactive and creative tasks','Step-by-step progression through language levels']],
 ['Exam preparation','Level A1–B2','Preparation to pass the exam successfully.',['Full exam support','Preparation for all parts of the exam','Learning materials provided','Exam task practice']],
 ['Personal','Individual','Learning at your own pace.',['Regular progress analysis','Flexible lesson schedule','Ongoing contact with your teacher','Personalised learning programme']]]],
 PL:['Wybierz swój format nauki','„Twoje tempo. Twój format. Twój wynik”','Co obejmuje:','Zapisz się na zajęcia','godz.',[
 ['Kompleksowy','Poziom A1–B2','Polski w codziennym życiu.',['Nauka w grupach 5–9-osobowych','Praktyka żywej komunikacji','Zadania interaktywne i kreatywne','Stopniowe opanowywanie poziomów językowych']],
 ['Egzaminacyjny','Poziom A1–B2','Przygotowanie do pomyślnego zdania egzaminu.',['Pełne wsparcie egzaminacyjne','Przygotowanie do wszystkich części egzaminu','Zapewniamy materiały dydaktyczne','Ćwiczenie zadań egzaminacyjnych']],
 ['Personalny','Indywidualnie','Nauka w Twoim tempie.',['Regularna analiza postępów','Elastyczny harmonogram zajęć','Stały kontakt z lektorem','Indywidualny program nauki']]]],
 SP:['Elige tu formato de aprendizaje','«Tu ritmo. Tu formato. Tu resultado»','Qué incluye:','Inscríbete en las clases','h',[
 ['Integral','Nivel A1–B2','Polaco para la vida cotidiana.',['Aprendizaje en grupos de 5–9 personas','Práctica de conversación real','Actividades interactivas y creativas','Dominio progresivo de los niveles del idioma']],
 ['Preparación de examen','Nivel A1–B2','Preparación para superar el examen con éxito.',['Apoyo integral para el examen','Preparación para todas las partes del examen','Proporcionamos materiales didácticos','Práctica de ejercicios de examen']],
 ['Personal','Individual','Aprendizaje a tu ritmo.',['Análisis periódico del progreso','Horario flexible de clases','Contacto continuo con el profesor','Programa de aprendizaje personalizado']]]]
};
const pricingNotes = {
  "UA": [
    "Орієнтовна вартість",
    "Вартість за годину",
    "Вартість навчання залежить від кількості навчальних годин. Для твоєї зручності передбачена можливість оплати двома платежами.",
    "Зв’яжися з нами — допоможемо підібрати програму відповідно до твоїх цілей та бюджету."
  ],
  "RU": [
    "Ориентировочная стоимость",
    "Стоимость за час",
    "Стоимость обучения зависит от количества учебных часов. Для твоего удобства предусмотрена возможность оплаты двумя платежами.",
    "Свяжись с нами — поможем подобрать программу в соответствии с твоими целями и бюджетом."
  ],
  "EN": [
    "Estimated price",
    "Hourly rate",
    "The cost of learning depends on the number of teaching hours. For your convenience, payment in two instalments is available.",
    "Get in touch — we’ll help you choose a programme that suits your goals and budget."
  ],
  "PL": [
    "Orientacyjna cena",
    "Cena za godzinę",
    "Koszt nauki zależy od liczby godzin zajęć. Dla Twojej wygody istnieje możliwość płatności w dwóch ratach.",
    "Skontaktuj się z nami — pomożemy Ci dobrać program do Twoich celów i budżetu."
  ],
  "SP": [
    "Precio orientativo",
    "Precio por hora",
    "El coste de la formación depende del número de horas lectivas. Para tu comodidad, ofrecemos la posibilidad de pagar en dos plazos.",
    "Ponte en contacto con nosotros — te ayudaremos a elegir un programa acorde con tus objetivos y presupuesto."
  ]
};

function PlanButton({dark,label,onApply}){
 const ref=useRef(null),textRef=useRef(null),arrow=useRef(null);
 useEffect(()=>{
  const el=ref.current;
  const measure=()=>{const s=getComputedStyle(el);const w=el.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);el.style.setProperty('--plan-label-travel',Math.max(0,w-textRef.current.offsetWidth)+'px');el.style.setProperty('--plan-arrow-travel',-Math.max(0,w-arrow.current.offsetWidth)+'px');};
  measure();if(!('ResizeObserver' in window))return;const observer=new ResizeObserver(measure);observer.observe(el);observer.observe(textRef.current);return()=>observer.disconnect();
 },[label]);
 return <button type="button" ref={ref} className="pricing__cta pricing__cta--application" onClick={onApply}>
  <span ref={textRef} className="pricing__cta-label">{label}</span>
  <span ref={arrow} className="pricing__arrow" aria-hidden="true"><img src={import.meta.env.BASE_URL+'icons/cta-arrow'+(dark?'-active':'')+'.svg'} width="36" height="36" alt=""/><img className="pricing__arrow-hover" src={import.meta.env.BASE_URL+'icons/cta-arrow'+(dark?'':'-active')+'.svg'} width="36" height="36" alt=""/></span>
 </button>;
}
export default function Pricing({language='UA',onApply}){
 const [heading,quote,includes,cta,hour,plans]=copy[language]??copy.UA;
 const [estimated,hourly,note,contact]=pricingNotes[language]??pricingNotes.UA;
 const root=useRef(null);
 useEffect(()=>{
  const section=root.current;
  const grid=section?.querySelector('.pricing__grid');
  if(!grid)return;
  const cards=[...grid.querySelectorAll('.pricing__card')];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=window.matchMedia('(min-width:951px)');
  let frame=0, navigationAligned=false;
  const prepareNavigation=()=>{
   navigationAligned=true;
   section.classList.remove('pricing--navigation-reveal');
   section.classList.add('pricing--navigation-pending');
   cards.forEach(card=>card.style.setProperty('--pricing-offset','0px'));
  };
  const revealNavigation=()=>{
   section.classList.remove('pricing--navigation-pending');
   section.classList.add('pricing--navigation-reveal');
  };
  const finishReveal=e=>{
   if(e.animationName==='pricing-navigation-card'&&e.target===cards[2])section.classList.remove('pricing--navigation-reveal');
  };
  section.addEventListener('pricing:prepare-navigation',prepareNavigation);
  section.addEventListener('pricing:reveal-navigation',revealNavigation);
  section.addEventListener('animationend',finishReveal);
  const update=()=>{
   frame=0;
   if(reduced.matches||!desktop.matches){cards.forEach(card=>card.style.removeProperty('--pricing-offset'));return;}
   const rect=grid.getBoundingClientRect(),vh=window.innerHeight;
   // Keep the direct navigation view aligned, including short desktop viewports.
   // Release only after leaving the pricing entrance region on a manual scroll.
   if(navigationAligned){
    if(rect.top>=vh || rect.bottom<=0 || rect.top<=vh*.28) navigationAligned=false;
    else {cards.forEach(card=>card.style.setProperty('--pricing-offset','0px'));return;}
   }
   const span=Math.max(1,vh*.72);
   const progress=Math.max(0,Math.min(1,(vh-rect.top)/span));
   const eased=progress*progress*(3-2*progress);
   const offsets=[65,-40,90];
   cards.forEach((card,i)=>card.style.setProperty('--pricing-offset',((1-eased)*offsets[i]).toFixed(2)+'px'));
  };
  const request=()=>{if(!frame)frame=requestAnimationFrame(update);};
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',request,{passive:true});
  reduced.addEventListener('change',request);
  desktop.addEventListener('change',request);
  update();
  return()=>{cancelAnimationFrame(frame);section.removeEventListener('pricing:prepare-navigation',prepareNavigation);section.removeEventListener('pricing:reveal-navigation',revealNavigation);section.removeEventListener('animationend',finishReveal);section.classList.remove('pricing--navigation-pending','pricing--navigation-reveal');window.removeEventListener('scroll',request);window.removeEventListener('resize',request);reduced.removeEventListener('change',request);desktop.removeEventListener('change',request);cards.forEach(card=>card.style.removeProperty('--pricing-offset'));};
 },[]);
 return <section id="pricing" className="pricing" ref={root} aria-labelledby="pricing-heading">
  <div className="pricing__backdrop" aria-hidden="true"/>
  <div className="pricing__topline"><h2 id="pricing-heading">{heading}</h2><span>{quote}</span></div>
  <div className="pricing__grid">
   {plans.map(([name,level,description,features],i)=><article key={i} className={'pricing__card pricing__card--'+i+(i===1?' pricing__card--dark':'')}>
    <div className="pricing__card-content">
     <div className="pricing__head"><h3>{name}</h3><span>{level}</span></div>
     <p className="pricing__description">{description}</p>
     <div className="pricing__price-block">
      <p className="pricing__price-label">{i<2?estimated:hourly}</p>
      <p className="pricing__price">{['40','45–50','75–85'][i]} zł/{hour}</p>
     </div>
     <div className="pricing__line" aria-hidden="true"/>
     <div className="pricing__features"><p>{includes}</p><ul>{features.map(feature=><li key={feature}>{feature}</li>)}</ul></div>
     <PlanButton dark={i===1} label={cta} onApply={()=>onApply?.(i)}/>
    </div>
   </article>)}
  </div>
  <div className="pricing__note">
   <p>{note}</p>
   <p>{contact}</p>
  </div>
 </section>;
}
