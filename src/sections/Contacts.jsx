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
const mapTiles = [{"x":72617,"y":43416,"left":-6.95122962933965,"top":-5.280376886609398},{"x":72618,"y":43416,"left":26.382103703993682,"top":-5.280376886609398},{"x":72619,"y":43416,"left":59.715437037327014,"top":-5.280376886609398},{"x":72617,"y":43417,"left":-6.95122962933965,"top":28.052956446723936},{"x":72618,"y":43417,"left":26.382103703993682,"top":28.052956446723936},{"x":72619,"y":43417,"left":59.715437037327014,"top":28.052956446723936},{"x":72617,"y":43418,"left":-6.95122962933965,"top":61.38628978005727},{"x":72618,"y":43418,"left":26.382103703993682,"top":61.38628978005727},{"x":72619,"y":43418,"left":59.715437037327014,"top":61.38628978005727}];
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
        <ContactLink icon="phone" href="tel:+48535228262">+48 535 228 262</ContactLink>
        <ContactLink icon="instagram" href={instagram} external>@skawi.pl_school</ContactLink>
        <ContactLink icon="facebook" href={facebook} external>Facebook</ContactLink>
      </address>
    </div>
    <div className="contacts__map contacts__map--styled">
      <a className="contacts__map-link" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={mapLabel}>
        <div className="contacts__map-canvas" aria-hidden="true">
          <div className="contacts__map-tiles">
            {mapTiles.map(tile => <img key={tile.x+'-'+tile.y} src={'https://tile.openstreetmap.org/17/'+tile.x+'/'+tile.y+'.png'} alt="" loading="lazy" width="256" height="256" style={{left:tile.left+'%',top:tile.top+'%'}} />)}
          </div>
          <div className="contacts__map-pin"><svg viewBox="0 0 32 42" width="32" height="42" fill="#D87750"><path d="M16 0C7.2 0 0 7.2 0 16c0 11 16 26 16 26s16-15 16-26C32 7.2 24.8 0 16 0Z"/><circle cx="16" cy="15" r="6" fill="#F6FFFC"/></svg></div>
        </div>
        <span className="contacts__map-address"><img src={base+'icons/contact-location.svg'} alt="" width="34" height="34"/><span><strong>Łagiewnicka 54/56</strong><small>91-463 Łódź, Polska</small></span></span>
      </a>
      <a className="contacts__map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
    </div>
  </section>;
}
