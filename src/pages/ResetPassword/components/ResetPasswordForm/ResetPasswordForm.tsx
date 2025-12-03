import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import PasswordInput from '@/components/PasswordInput';
import Button from '@/components/Button';
import Alert from '@/components/Alert';
import { passwordSchema } from '@/utils/validationSchemas';

const schema = z
  .object({
    password: passwordSchema,
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'As senhas não coincidem',
    path: ['confirm'],
  });

type FormValues = z.infer<typeof schema>;

type Props = {
  onSubmit: (password: string) => Promise<void>;
};

export default function ResetPasswordForm({ onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setError,
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const handleFormSubmit = async (values: FormValues) => {
    try {
      await onSubmit(values.password);
      reset();
      setError('root', {
        type: 'success',
        message: 'Senha redefinida com sucesso. Redirecionando para o login...',
      });
    } catch (err) {
      setError('root', {
        message: err instanceof Error ? err.message : 'Erro ao redefinir senha',
      });
    }
  };

  return (
    <form className="auth-page-form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <PasswordInput
        id="password"
        label="Digite sua nova senha"
        placeholder="Digite sua senha"
        required
        {...register('password')}
        error={errors.password?.message}
        helperText="Mínimo de 6 caracteres"
      />

      <PasswordInput
        id="confirm"
        label="Repetir sua nova senha"
        placeholder="Digite sua senha"
        required
        {...register('confirm')}
        error={errors.confirm?.message}
      />

      {errors.root?.message && (
        <Alert
          variant={'type' in errors.root && errors.root.type === 'success' ? 'success' : 'error'}
        >
          {errors.root.message}
        </Alert>
      )}

      <Button type="submit" isLoading={isSubmitting} disabled={!isValid}>
        Acessar minha conta
      </Button>

      <div className="auth-page-actions auth-page-actions--center">
        <Link className="auth-page-link" to="/login">
          Voltar para login
        </Link>
      </div>
    </form>
  );
}
