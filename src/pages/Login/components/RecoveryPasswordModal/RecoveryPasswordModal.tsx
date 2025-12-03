import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useCallback } from 'react';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Alert from '@/components/Alert';
import Modal from '@/components/Modal';
import { emailSchema } from '@/utils/validationSchemas';

const recoverySchema = z.object({
  email: emailSchema,
});

type RecoveryFormValues = z.infer<typeof recoverySchema>;

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string) => Promise<void>;
};

export default function RecoveryPasswordModal({ isOpen, onClose, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<RecoveryFormValues>({
    resolver: zodResolver(recoverySchema),
  });

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      reset();
    }, 300);
  }, [onClose, reset]);

  const handleFormSubmit = async (values: RecoveryFormValues) => {
    try {
      await onSubmit(values.email);
      setError('root', {
        type: 'success',
        message: 'E-mail enviado! Verifique sua caixa de entrada para redefinir sua senha.',
      });
    } catch (err) {
      setError('root', {
        message: err instanceof Error ? err.message : 'Erro ao enviar recuperação',
      });
    }
  };

  useEffect(() => {
    if (errors.root?.type === 'success' && errors.root?.message && isOpen) {
      const timer = setTimeout(() => {
        handleClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errors.root, handleClose, isOpen]);

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title="Redefinir senha"
      description="Digite seu endereço de e-mail para receber um link seguro para redefinir sua senha."
    >
      <form className="auth-page-form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        <Input
          id="recover-email"
          type="email"
          label="E-mail"
          placeholder="Seu email"
          autoComplete="email"
          required
          {...register('email')}
          error={errors.email?.message}
        />

        {errors.root?.message && (
          <Alert
            variant={'type' in errors.root && errors.root.type === 'success' ? 'success' : 'error'}
          >
            {errors.root.message}
          </Alert>
        )}

        <Button type="submit" isLoading={isSubmitting}>
          Enviar solicitação
        </Button>
      </form>
    </Modal>
  );
}
