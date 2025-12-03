import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '@/components/Input';
import PasswordInput from '@/components/PasswordInput';
import Button from '@/components/Button';
import Alert from '@/components/Alert';
import { emailSchema, passwordSchema } from '@/utils/validationSchemas';

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

type LoginFormValues = z.infer<typeof loginSchema>;

type Props = {
  onSubmit: (values: LoginFormValues) => Promise<void>;
  onForgotPasswordClick: () => void;
};

export default function LoginForm({ onSubmit, onForgotPasswordClick }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const [rememberMe, setRememberMe] = useState(false);

  const handleFormSubmit = async (values: LoginFormValues) => {
    try {
      await onSubmit(values);
    } catch (err) {
      setError('root', { message: err instanceof Error ? err.message : 'Erro ao realizar login' });
    }
  };

  return (
    <form className="auth-page-form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <Input
        id="email"
        type="email"
        label="Email"
        placeholder="Digite seu e-mail"
        autoComplete="email"
        required
        {...register('email')}
        error={errors.email?.message}
      />

      <PasswordInput
        id="password"
        label="Senha"
        placeholder="Digite sua senha"
        autoComplete="current-password"
        required
        {...register('password')}
        error={errors.password?.message}
      />

      <div className="auth-page-actions auth-page-actions--space-between">
        <label className="auth-page-checkbox">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          Lembrar da senha
        </label>
        <button type="button" className="auth-page-link" onClick={onForgotPasswordClick}>
          Esqueci minha senha
        </button>
      </div>

      {errors.root?.message && <Alert variant="error">{errors.root.message}</Alert>}

      <Button type="submit" isLoading={isSubmitting} aria-busy={isSubmitting}>
        Acessar minha conta
      </Button>
    </form>
  );
}
