import './Footer.css';

const copy = {
 UA: ['Усі права захищені.', 'Політика конфіденційності', 'Правила обробки персональних даних', 'Написати на пошту'],
 RU: ['Все права защищены.', 'Политика конфиденциальности', 'Правила обработки персональных данных', 'Написать на почту'],
 PL: ['Wszelkie prawa zastrzeżone.', 'Polityka prywatności', 'Zasady przetwarzania danych osobowych', 'Napisz e-mail'],
 EN: ['All rights reserved.', 'Privacy policy', 'Personal data processing rules', 'Send an email'],
 SP: ['Todos los derechos reservados.', 'Política de privacidad', 'Normas de tratamiento de datos personales', 'Enviar un correo'],
};
const base = import.meta.env.BASE_URL;
const links = [
 ['instagram', 'Instagram', 'https://www.instagram.com/skawi.pl_school?cplk=MTlkbW1kd3QycGdscA=='],
 ['facebook', 'Facebook', 'https://www.facebook.com/share/1ChZqasTbN/'],
 ['telegram', 'Telegram', null],
 ['mail', null, 'mailto:skawischool@gmail.com'],
];
export default function Footer({language='UA', inert=false}) {
 const [rights, privacy, data, email] = copy[language] ?? copy.UA;
 return <footer className="footer" inert={inert}>
  <div className="footer__top">
   <img className="footer__logo" src={base+'images/logo.webp'} width="130" height="130" alt="SKAWI Premium"/>
   <div className="footer__social">
    {links.map(([icon,label,href]) => {
     const img = <img src={base+'icons/footer-'+icon+'.svg'} width="36" height="36" alt=""/>;
     return href ? <a key={icon} href={href} aria-label={label ?? email} {...(href.startsWith('https:')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{img}</a> : <span key={icon} role="img" aria-label={label}>{img}</span>;
    })}
   </div>
  </div>
  <div className="footer__wordmark" aria-hidden="true">SKAWI</div>
  <div className="footer__bottom">
   <p>© 2022–2026 SKAWI Premium Szkoła językowa. {rights}</p>
   <div className="footer__legal"><span>{privacy}</span><span>{data}</span></div>
  </div>
 </footer>;
}
