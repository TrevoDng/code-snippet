// src/components/nav/TopNav.tsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPuzzlePiece, 
  faBars, 
  faTimes,
  faCode,
  faNewspaper,
  faQuestionCircle,
  faInfoCircle,
  faUsers,
  faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';

interface NavLink {
  label: string;
  href: string;
  icon?: any;
  external?: boolean;
}

const TopNav: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks: NavLink[] = [
    { label: 'Our Team', href: '#team', icon: faUsers },
    { label: 'Tech News', href: '#news', icon: faNewspaper },
    { label: 'Help', href: '/help', icon: faQuestionCircle },
    { label: 'About', href: '#about', icon: faInfoCircle },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav style={navStyle}>
      <div style={navContainerStyle}>
        {/* Logo / Brand */}
        <div style={brandStyle}>
          <div style={iconWrapperStyle}>
            <FontAwesomeIcon 
              icon={faPuzzlePiece} 
              style={iconStyle} 
            />
          </div>
          <div style={brandTextStyle}>
            <span style={brandTextLight}>Code</span>
            <span style={brandTextAccent}>Snippet</span>
            <span style={brandTextLight}></span>
          </div>
        </div>

        {/* Desktop Navigation */}
        {!isMobile && (
          <div style={navLinksStyle}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={navLinkStyle}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                {link.icon && (
                  <FontAwesomeIcon 
                    icon={link.icon} 
                    style={{ marginRight: '6px', fontSize: '14px' }} 
                  />
                )}
                {link.label}
                {link.external && (
                  <FontAwesomeIcon 
                    icon={faExternalLinkAlt} 
                    style={{ marginLeft: '4px', fontSize: '10px', opacity: 0.6 }} 
                  />
                )}
              </a>
            ))}
            <a href="https://trevodng.github.io/code-snippet/" style={ctaButtonStyle} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faCode} style={{ marginRight: '6px' }} />
              Try Now
            </a>
          </div>
        )}

        {/* Mobile Menu Toggle */}
        {isMobile && (
          <button onClick={toggleMenu} style={menuButtonStyle}>
            <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} style={{ fontSize: '24px', color: '#fff' }} />
          </button>
        )}
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobile && isMenuOpen && (
        <div style={mobileMenuStyle}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={mobileNavLinkStyle}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.icon && (
                <FontAwesomeIcon 
                  icon={link.icon} 
                  style={{ marginRight: '10px', fontSize: '16px', color: '#cc1866' }} 
                />
              )}
              {link.label}
              {link.external && (
                <FontAwesomeIcon 
                  icon={faExternalLinkAlt} 
                  style={{ marginLeft: 'auto', fontSize: '12px', opacity: 0.4 }} 
                />
              )}
            </a>
          ))}
          <a 
            href="https://trevodng.github.io/code-snippet/" 
            style={mobileCtaButtonStyle}
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
          >
            <FontAwesomeIcon icon={faCode} style={{ marginRight: '10px' }} />
            Try Now
          </a>
        </div>
      )}
    </nav>
  );
};

// ─── Styles ──────────────────────────────────────────────

const navStyle: React.CSSProperties = {
  width: '95%',
 /* maxWidth: '1400px',*/
  margin: '16px auto',
  backgroundColor: '#1a1a1a',
  borderRadius: '12px',
  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(204, 24, 102, 0.08)',
  border: '1px solid #2a2a2a',
  position: 'sticky',
  top: '16px',
  zIndex: 100,
};

const navContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '14px 24px',
  flexWrap: 'wrap',
};

const brandStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
};

const iconWrapperStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '42px',
  height: '42px',
  backgroundColor: 'rgba(204, 24, 102, 0.12)',
  borderRadius: '12px',
  border: '1px solid rgba(204, 24, 102, 0.20)',
};

const iconStyle: React.CSSProperties = {
  color: '#cc1866',
  fontSize: '20px',
};

const brandTextStyle: React.CSSProperties = {
  fontSize: '18px',
  fontWeight: '700',
  display: 'flex',
  alignItems: 'center',
  gap: '2px',
  flexWrap: 'wrap',
};

const brandTextLight: React.CSSProperties = {
  color: '#ffffff',
};

const brandTextAccent: React.CSSProperties = {
  color: '#cc1866',
};

// ─── Desktop nav ──────────────────────────────────────────

const navLinksStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const navLinkStyle: React.CSSProperties = {
  color: '#aaa',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: '500',
  padding: '8px 16px',
  borderRadius: '8px',
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
};

const ctaButtonStyle: React.CSSProperties = {
  backgroundColor: '#cc1866',
  color: '#fff',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: '600',
  padding: '8px 20px',
  borderRadius: '8px',
  transition: 'all 0.25s ease',
  display: 'flex',
  alignItems: 'center',
  marginLeft: '4px',
  border: 'none',
  cursor: 'pointer',
};

// ─── Mobile ──────────────────────────────────────────────

const menuButtonStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  padding: '6px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const mobileMenuStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  padding: '8px 20px 20px',
  gap: '4px',
  borderTop: '1px solid #2a2a2a',
};

const mobileNavLinkStyle: React.CSSProperties = {
  color: '#ddd',
  textDecoration: 'none',
  fontSize: '15px',
  fontWeight: '500',
  padding: '12px 16px',
  borderRadius: '8px',
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: 'transparent',
};

const mobileCtaButtonStyle: React.CSSProperties = {
  backgroundColor: '#cc1866',
  color: '#fff',
  textDecoration: 'none',
  fontSize: '15px',
  fontWeight: '600',
  padding: '12px 20px',
  borderRadius: '8px',
  transition: 'all 0.25s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '8px',
  border: 'none',
  cursor: 'pointer',
};

// ─── Hover effects (via global styles) ──────────────────

// We'll add these to index.css
const hoverStyles = `
  .nav-link:hover {
    color: #ffffff !important;
    background: rgba(255, 255, 255, 0.05);
  }
  .cta-button:hover {
    background: #e01a74 !important;
    transform: scale(1.02);
    box-shadow: 0 4px 20px rgba(204, 24, 102, 0.35);
  }
  .mobile-nav-link:hover {
    background: rgba(204, 24, 102, 0.08) !important;
    color: #ffffff !important;
  }
  .mobile-cta-button:hover {
    background: #e01a74 !important;
    transform: scale(1.02);
  }
`;

// Inject hover styles
const styleSheet = document.createElement('style');
styleSheet.textContent = hoverStyles;
document.head.appendChild(styleSheet);

export default TopNav;
