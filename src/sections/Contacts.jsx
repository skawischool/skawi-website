import './Contacts.css';

const copy = {
  UA: ['Контакти та локація', 'Skawi Szkoła języka polskiego dla cudzoziemców', 'Є питання? Давайте обговоримо!', '«Ми поруч, щоб твоя мовна подорож почалася»', 'ul. Łagiewnicka 54/56', 'Відкрити карту'],
  PL: ['Kontakt i lokalizacja', 'Skawi Szkoła języka polskiego dla cudzoziemców', 'Masz pytania? Porozmawiajmy!', '„Jesteśmy obok, aby rozpoczęła się Twoja językowa podróż”', 'ul. Łagiewnicka 54/56', 'Otwórz mapę'],
  EN: ['Contact and location', 'Skawi Szkoła języka polskiego dla cudzoziemców', 'Have questions? Let’s talk!', '“We are here to help you start your language journey”', 'ul. Łagiewnicka 54/56', 'Open map'],
  SP: ['Contacto y ubicación', 'Skawi Szkoła języka polskiego dla cudzoziemców', '¿Tienes preguntas? ¡Hablemos!', '«Estamos a tu lado para que comience tu viaje lingüístico»', 'ul. Łagiewnicka 54/56', 'Abrir mapa'],
  RU: ['Контакты и расположение', 'Skawi Szkoła języka polskiego dla cudzoziemców', 'Есть вопросы? Давайте обсудим!', '«Мы рядом, чтобы твоё языковое путешествие началось»', 'ul. Łagiewnicka 54/56', 'Открыть карту'],
};
const base = import.meta.env.BASE_URL;
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('ul. Łagiewnicka 54/56, 91-463 Łódź, Poland');
const instagram = 'https://www.instagram.com/skawi.pl_school?cplk=MTlkbW1kd3QycGdscA==';
const facebook = 'https://www.facebook.com/share/1ChZqasTbN/';

function ContactLink({ icon, href, external, children }) {
  return <a className="contacts__link" href={href} {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
    <img src={base + 'icons/contact-' + icon + '.svg'} alt="" width="34" height="34" />
    <span>{children}</span>
  </a>;
}

export default function Contacts({ language = 'UA' }) {
  const [eyebrow, title, intro, quote, address, mapLabel] = copy[language] ?? copy.UA;
  return <section className="contacts" id="contacts" aria-labelledby="contacts-heading">
    <div className="contacts__accent" aria-hidden="true" />
    <div className="contacts__top">
      <p className="contacts__eyebrow">{eyebrow}</p>
      <p className="contacts__quote">{quote}</p>
    </div>
    <div className="contacts__content">
      <h2 id="contacts-heading">{title}</h2>
      <p className="contacts__intro">{intro}</p>
      <address className="contacts__details">
        <ContactLink icon="location" href={mapUrl} external>{address}<br />91-463 Łódź</ContactLink>
        <ContactLink icon="phone" href="tel:+48535228264">+48 535 228 264</ContactLink>
        <ContactLink icon="phone" href="tel:+48725220935">+48 725 220 935</ContactLink>
        <ContactLink icon="instagram" href={instagram} external>@skawi.pl_school</ContactLink>
        <ContactLink icon="facebook" href={facebook} external>Facebook</ContactLink>
      </address>
    </div>
    <a className="contacts__map" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={mapLabel}>
      <img src={base + 'images/Image-Map.webp'} alt="" width="924" height="520" loading="lazy" />
    </a>
  </section>;
}
