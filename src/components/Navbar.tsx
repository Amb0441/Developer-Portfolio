import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { name: 'Work', id: 'projects' },
  { name: 'Stack', id: 'skills' },
  { name: 'About', id: 'about' },
  { name: 'Contact', id: 'contact' },
];

export function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  // Clear at the very top, so the print shows through; the page's own colour after that.
  const [atTop, setAtTop] = useState(true);
  const [active, setActive] = useState('');
  const { setTheme } = useTheme();

  const toggleTheme = () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    setTheme(next);
  };

  useEffect(() => {
    const onScroll = () => setAtTop(scrollY < 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    const sectionWatch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? '' : current));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) sectionWatch.observe(section);
    }
    return () => {
      removeEventListener('scroll', onScroll);
      sectionWatch.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const wide = matchMedia('(min-width: 768px)');
    const onWide = () => setMenuOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="nav night" data-top={atTop && !menuOpen}>
      <nav className="wrap nav__bar" aria-label="Main">
        <a href="#hero" className="nav__mark" onClick={() => setMenuOpen(false)}>
          <img src="/favicon.svg" alt="" width="28" height="28" />
          <span>AMB</span>
          <span className="sr-only">, back to top</span>
        </a>

        <div className="nav__links">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav__tools">
          <button type="button" className="nav__resume" onClick={onOpenResume} aria-haspopup="dialog">
            Resume
          </button>
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Sun className="hidden dark:block" size={20} strokeWidth={1.75} />
            <Moon className="block dark:hidden" size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="icon-button nav__menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="menu"
          >
            {menuOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <div id="menu" className="menu" hidden={!menuOpen}>
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)}>
            {link.name}
          </a>
        ))}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onOpenResume();
          }}
          aria-haspopup="dialog"
        >
          Resume
        </button>
      </div>
    </header>
  );
}
