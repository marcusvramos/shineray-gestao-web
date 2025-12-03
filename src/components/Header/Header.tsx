import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { HamburgerIcon, ChevronDownIcon, LogoHomeIcon } from '@/components/icons';
import { MobileMenu } from '@/components/MobileMenu';
import './Header.css';

type Tab = {
  label: string;
  path: string;
};

const tabs: Tab[] = [
  { label: 'Home', path: '/home' },
  { label: 'Avaliações', path: '/reviews' },
  { label: 'Agendamento', path: '/scheduling' },
];

type HeaderProps = {
  pageTitle?: string;
};

export default function Header({ pageTitle }: HeaderProps = {}) {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/login', { replace: true });
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <LogoHomeIcon className="header__logo-image" />
        </div>

        {pageTitle ? (
          <h1 className="header__page-title">{pageTitle}</h1>
        ) : (
          <nav className="header__nav header__nav--desktop">
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                className={({ isActive }) =>
                  `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        )}

        <button
          className="header__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Abrir menu"
        >
          <HamburgerIcon />
        </button>

        <div className="header__profile">
          <button
            className="header__profile-button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            <img
              src="https://i.pravatar.cc/40?img=2"
              alt="Avatar do usuário"
              className="header__profile-avatar"
            />
            <div className="header__profile-info">
              <span className="header__profile-name">Moni Roy</span>
              <span className="header__profile-role">Admin</span>
            </div>
            <div
              className={`header__profile-icon ${isDropdownOpen ? 'header__profile-icon--open' : ''}`}
            >
              <ChevronDownIcon />
            </div>
          </button>

          {isDropdownOpen && (
            <div className="header__dropdown">
              <button className="header__dropdown-item" onClick={handleLogout}>
                Sair
              </button>
            </div>
          )}
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        userName="Moni Roy"
        userAvatar="https://i.pravatar.cc/32?img=2"
      />
    </header>
  );
}
