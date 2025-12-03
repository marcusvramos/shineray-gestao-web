import logoImage from '@/assets/logo-login.png';
import './Logo.css';

export default function Logo() {
  return (
    <div className="logo">
      <img src={logoImage} alt="Shineray" className="logo__image" />
    </div>
  );
}
