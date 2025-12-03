import { NavLink, useNavigate } from 'react-router-dom';
import menuBackground from '@/assets/menu-background.png';
import { LogoutIcon, ChevronRightIcon, CloseIcon } from '@/components/icons';
import './MobileMenu.css';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  userAvatar?: string;
}

const menuItems = [
  { label: 'Home', path: '/home' },
  { label: 'Agendamento', path: '/scheduling' },
  { label: 'Avaliações', path: '/reviews' },
  { label: 'Suporte', path: '/support' },
];

export function MobileMenu({
  isOpen,
  onClose,
  userName = 'Moni Roy',
  userAvatar,
}: MobileMenuProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/login', { replace: true });
  };

  const handleNavClick = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="mobile-menu__backdrop" onClick={onClose} />
      <div className="mobile-menu">
        <button className="mobile-menu__close" onClick={onClose} aria-label="Fechar menu">
          <CloseIcon size={24} color="#000000" />
        </button>

        <div className="mobile-menu__background">
          <img src={menuBackground} alt="" className="mobile-menu__background-image" />
          <div className="mobile-menu__overlay" />
        </div>

        <div className="mobile-menu__content">
          <h2 className="mobile-menu__title">Menu</h2>

          <nav className="mobile-menu__nav">
            {menuItems.map((item, index) => (
              <div key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `mobile-menu__item ${isActive ? 'mobile-menu__item--active' : ''}`
                  }
                  onClick={handleNavClick}
                >
                  <span className="mobile-menu__item-text">{item.label}</span>
                  <ChevronRightIcon size={20} color="#FFFFFF" className="mobile-menu__item-icon" />
                </NavLink>
                {index < menuItems.length - 1 && <div className="mobile-menu__divider" />}
              </div>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <div className="mobile-menu__user">
              <img
                src={userAvatar || 'https://i.pravatar.cc/32?img=2'}
                alt={userName}
                className="mobile-menu__user-avatar"
              />
              <span className="mobile-menu__user-name">{userName}</span>
            </div>
            <button className="mobile-menu__logout" onClick={handleLogout}>
              <LogoutIcon size={20} color="#FFFFFF" className="mobile-menu__logout-icon" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
