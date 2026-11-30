import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SectionId } from "../../hooks/useActiveSection";
import portfolio from "../../content/portfolio";
import {
  menuContainer,
  menuNav,
  menuItem,
  menuFooter,
  menuSocialLink,
} from "./MobileMenu.css";

const NAV_LINKS: { label: string; id: SectionId }[] = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  close: () => void;
  activeSection: SectionId;
}

// A disclosure panel controlled by the navbar's menu button. It sits directly
// below the header, so the header (logo and button) stays visible and usable.
// Escape handling, scroll lock and inerting the page behind live in Navbar.
export const MobileMenu = ({
  id,
  isOpen,
  close,
  activeSection,
}: MobileMenuProps) => (
  <nav
    id={id}
    className={menuContainer[isOpen ? "open" : "closed"]}
    aria-label="Mobile navigation"
    inert={!isOpen || undefined}
  >
    <div className={menuNav}>
      {NAV_LINKS.map(({ label, id: sectionId }) => (
        <a
          key={sectionId}
          href={`#${sectionId}`}
          className={
            menuItem[activeSection === sectionId ? "active" : "inactive"]
          }
          aria-current={activeSection === sectionId ? "true" : undefined}
          onClick={close}
        >
          {label}
        </a>
      ))}
    </div>
    <div className={menuFooter}>
      <a
        className={menuSocialLink}
        href={portfolio.social.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
      >
        <FiGithub size={18} aria-hidden="true" />
      </a>
      <a
        className={menuSocialLink}
        href={portfolio.social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
      >
        <FiLinkedin size={18} aria-hidden="true" />
      </a>
    </div>
  </nav>
);
