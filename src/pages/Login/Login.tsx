import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '@/components/AuthLayout';
import Logo from '@/components/Logo';
import LoginForm from './components/LoginForm';
import RecoveryPasswordModal from './components/RecoveryPasswordModal';
import { authApi } from '@/services/authApi';
import bannerImage from '@/assets/banner-login.png';

export default function Login() {
  const navigate = useNavigate();
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);

  const handleLoginSubmit = async (values: { email: string; password: string }) => {
    await authApi.login(values);
    navigate('/home', { replace: true });
  };

  const handleRecoverySubmit = async (email: string) => {
    await authApi.requestPasswordReset({ email });
  };

  return (
    <AuthLayout heroImageUrl={bannerImage}>
      <div className="auth-page-logo">
        <Logo />
      </div>

      <div className="auth-page-heading">
        <h2>Faça seu login</h2>
        <p>Por favor, insira seu e-mail e senha para continuar</p>
      </div>

      <LoginForm
        onSubmit={handleLoginSubmit}
        onForgotPasswordClick={() => setIsRecoveryModalOpen(true)}
      />

      <RecoveryPasswordModal
        isOpen={isRecoveryModalOpen}
        onClose={() => setIsRecoveryModalOpen(false)}
        onSubmit={handleRecoverySubmit}
      />
    </AuthLayout>
  );
}
