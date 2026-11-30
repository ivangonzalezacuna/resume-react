import { SectionId } from "../../hooks/useActiveSection";
import { menuContainer, menuNav, menuItem } from "./MobileMenu.css";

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
  <div
    id={id}
    className={menuContainer[isOpen ? "open" : "closed"]}
    inert={!isOpen || undefined}
  >
    <nav className={menuNav} aria-label="Mobile navigation">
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
    </nav>
  </div>
);
