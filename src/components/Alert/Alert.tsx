import clsx from 'classnames';
import { PropsWithChildren } from 'react';
import './Alert.css';

type Props = PropsWithChildren<{
  variant?: 'error' | 'success' | 'info';
}>;

export default function Alert({ children, variant = 'info' }: Props) {
  return (
    <div
      role="status"
      className={clsx('alert', {
        'alert-error': variant === 'error',
        'alert-success': variant === 'success',
        'alert-info': variant === 'info',
      })}
    >
      {children}
    </div>
  );
}
