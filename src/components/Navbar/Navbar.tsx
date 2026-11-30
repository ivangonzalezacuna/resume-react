import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { Logo } from "../Logo";
import { MobileMenu } from "../MobileMenu";
import { useActiveSection, SectionId } from "../../hooks/useActiveSection";
import portfolio from "../../content/portfolio";
import { DESKTOP_QUERY } from "../../styles/layout";
import {
  nav,
  navInner,
  navLinks,
  navItem,
  socialLinks,
  socialLink,
  hamburgerButton,
} from "./Navbar.css";
import { FiGithub, FiLinkedin, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS: { label: string; id: SectionId }[] = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const MENU_ID = "mobile-menu";

// Everything outside the header and the menu. Marked inert while the menu is
// open so keyboard focus and screen readers cannot reach content that the
// menu is covering.
const PAGE_CONTENT = "#main-content, footer, .skip-nav";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Logo click closes the menu and then moves focus to the page content, which
  // is still inert until the close has been committed. Flush it first.
  const handleLogoClick = useCallback(() => {
    flushSync(() => setMenuOpen(false));
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const pageContent = document.querySelectorAll(PAGE_CONTENT);
    pageContent.forEach((el) => el.setAttribute("inert", ""));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    // The menu does not exist in the desktop layout, so close it rather than
    // leave the page locked and the header solid after a resize or rotation.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
      pageContent.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={nav[scrolled || menuOpen ? "solid" : "default"]}
        aria-label="Primary navigation"
      >
        <div className={navInner}>
          <Logo onClose={handleLogoClick} />
          <div className={navLinks}>
            {NAV_LINKS.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className={navItem[activeSection === id ? "active" : "default"]}
              >
                {label}
              </a>
            ))}
          </div>
          <div className={socialLinks}>
            <a
              className={socialLink}
              href={portfolio.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FiGithub size={18} aria-hidden="true" />
            </a>
            <a
              className={socialLink}
              href={portfolio.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FiLinkedin size={18} aria-hidden="true" />
            </a>
          </div>
          <button
            ref={menuButtonRef}
            className={hamburgerButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <FiX size={22} aria-hidden="true" />
            ) : (
              <FiMenu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      <MobileMenu
        id={MENU_ID}
        isOpen={menuOpen}
        close={closeMenu}
        activeSection={activeSection}
      />
    </>
  );
};
