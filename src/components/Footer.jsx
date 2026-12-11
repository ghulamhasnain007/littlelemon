import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Logo light />
        <nav aria-label="Footer">
          <h2>Navigation</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </nav>
        <address>
          <h2>Contact</h2>
          <p>123 Lemon Street<br />Chicago, IL 60601</p>
          <p><a href="tel:+13125550142">(312) 555-0142</a><br /><a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a></p>
        </address>
        <div>
          <h2>Hours</h2>
          <p>Dinner daily<br />17:00 to 23:30</p>
          <h2>Social</h2>
          <ul className="social-links" aria-label="Social media">
            <li><img src="/assets/icon-facebook.svg" alt="Facebook" /></li>
            <li><img src="/assets/icon-instagram.svg" alt="Instagram" /></li>
            <li><img src="/assets/icon-pinterest.svg" alt="Pinterest" /></li>
            <li><img src="/assets/icon-snapchat.svg" alt="Snapchat" /></li>
            <li><img src="/assets/icon-yelp.svg" alt="Yelp" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
