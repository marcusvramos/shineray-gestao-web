import { forwardRef, InputHTMLAttributes, useState } from 'react';
import clsx from 'classnames';
import { EyeIcon, EyeOffIcon } from '@/components/icons';
import './PasswordInput.css';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string;
  error?: string;
  helperText?: string;
};

const PasswordInput = forwardRef<HTMLInputElement, Props>(
  ({ label, error, helperText, id, className, ...rest }, ref) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
      <div className="password-input-wrapper">
        {label && (
          <label htmlFor={id} className="password-input-label">
            {label} {rest.required && <span aria-hidden> *</span>}
          </label>
        )}
        <div className="password-input-field-wrapper">
          <div className="password-input-container">
            <input
              ref={ref}
              id={id}
              type={isPasswordVisible ? 'text' : 'password'}
              className={clsx('password-input-field', className)}
              aria-invalid={!!error}
              {...rest}
            />
            <button
              type="button"
              className="password-toggle-btn"
              aria-label={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
              onClick={() => setIsPasswordVisible((v) => !v)}
            >
              {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
          {error ? (
            <span className="password-input-error" role="alert">
              {error}
            </span>
          ) : helperText ? (
            <span className="password-input-helper">{helperText}</span>
          ) : null}
        </div>
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
