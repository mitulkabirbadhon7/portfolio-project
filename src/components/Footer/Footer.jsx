import { PROFILE_DATA, NAVIGATION_ITEMS } from '../../data';
import { ArrowUpIcon } from '../Icons/Icons';
import './Footer.css';

/**
 * Site footer shared across all pages with copyright notice,
 * page links, and back-to-top action.
 */
export function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__copy">
          <p className="footer__name">
            &copy; {currentYear} {PROFILE_DATA.fullName}. Built with HTML, CSS,
            JavaScript &amp; React.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className="footer__link"
              onClick={(event) => onNavigate(event, item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="footer__top-btn"
          aria-label="Scroll back to top"
          onClick={handleScrollTop}
        >
          <span>Top</span>
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  );
}
