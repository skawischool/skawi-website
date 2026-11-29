import './Contacts.css';

const copy = {
  UA: ['Контакти та локація', 'Школа мов SKAWI Premium', 'Є питання? Давайте обговоримо!', '«Ми поруч, щоб твоя мовна подорож почалася.»', 'м. Лодзь, вул. Лагевницька 50 (54/56)', 'Відкрити карту'],
  PL: ['Kontakt i lokalizacja', 'Szkoła językowa SKAWI Premium', 'Masz pytania? Porozmawiajmy!', '„Jesteśmy obok, aby rozpoczęła się Twoja językowa podróż.”', 'Łódź, ul. Łagiewnicka 50 (54/56)', 'Otwórz mapę'],
  EN: ['Contact and location', 'SKAWI Premium language school', 'Have questions? Let’s talk!', '“We are here to help you start your language journey.”', 'Łódź, Łagiewnicka Street 50 (54/56)', 'Open map'],
  SP: ['Contacto y ubicación', 'Escuela de idiomas SKAWI Premium', '¿Tienes preguntas? ¡Hablemos!', '«Estamos a tu lado para que comience tu viaje lingüístico.»', 'Łódź, calle Łagiewnicka 50 (54/56)', 'Abrir mapa'],
  RU: ['Контакты и расположение', 'Школа языков SKAWI Premium', 'Есть вопросы? Давайте обсудим!', '«Мы рядом, чтобы твоё языковое путешествие началось.»', 'г. Лодзь, ул. Лагевницкая 50 (54/56)', 'Открыть карту'],
};
const base = import.meta.env.BASE_URL;
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Łagiewnicka 50, 91-463 Łódź, Poland');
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
      <h2 id="contacts-heading"><span className="contacts__title-desktop">{title}</span><span className="contacts__title-mobile">{language === "EN" ? "Language school" : title.replace(" SKAWI Premium", "")}<br />SKAWI Premium</span></h2>
      <p className="contacts__intro">{intro}</p>
      <address className="contacts__details">
        <ContactLink icon="location" href={mapUrl} external>{address}<br />Łagiewnicka 50, 91-463 Łódź</ContactLink>
        <ContactLink icon="phone" href="tel:+48535228262">+48 535 228 262</ContactLink>
        <ContactLink icon="instagram" href={instagram} external>@skawi.pl_school</ContactLink>
        <ContactLink icon="facebook" href={facebook} external>Facebook</ContactLink>
      </address>
    </div>
    <a className="contacts__map" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={mapLabel}>
      <img src={base + 'images/Map- Image.webp'} alt="" width="924" height="520" loading="lazy" />
    </a>
  </section>;
}
