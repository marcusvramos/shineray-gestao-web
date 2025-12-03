import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import AuthLayout from '@/components/AuthLayout';
import Logo from '@/components/Logo';
import ResetPasswordForm from './components/ResetPasswordForm';
import { authApi } from '@/services/authApi';
import bannerImage from '@/assets/banner-login.png';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token') || '';

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true });
    }
  }, [token, navigate]);

  const handleResetPasswordSubmit = async (password: string) => {
    await authApi.resetPassword({ token, password });

    setTimeout(() => {
      navigate('/login', { replace: true });
    }, 2000);
  };

  return (
    <AuthLayout heroImageUrl={bannerImage}>
      <div className="auth-page-logo">
        <Logo />
      </div>

      <div className="auth-page-heading">
        <h2>Recupere sua senha</h2>
        <p>Por favor, insira sua nova senha</p>
      </div>

      <ResetPasswordForm onSubmit={handleResetPasswordSubmit} />
    </AuthLayout>
  );
}
