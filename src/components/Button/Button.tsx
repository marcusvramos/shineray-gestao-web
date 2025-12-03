import { ButtonHTMLAttributes } from 'react';
import clsx from 'classnames';
import Spinner from '@/components/Spinner';
import './Button.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
};

export default function Button({
  isLoading,
  variant = 'primary',
  className,
  children,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      className={clsx('button', `button--${variant}`, isLoading && 'button--loading', className)}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading && (
        <span className="button-spinner">
          <Spinner size="sm" color="white" />
        </span>
      )}
      <span className={clsx('button-content', isLoading && 'button-content--loading')}>
        {children}
      </span>
    </button>
  );
}
