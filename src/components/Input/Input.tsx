import { forwardRef, InputHTMLAttributes } from 'react';
import clsx from 'classnames';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
};

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, id, error, helperText, className, ...rest }, ref) => {
    return (
      <div className="input-wrapper">
        {label && (
          <label htmlFor={id} className="input-label">
            {label} {rest.required && <span aria-hidden> *</span>}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={clsx('input-field', className)}
          aria-invalid={!!error}
          {...rest}
        />
        {error ? (
          <span className="input-error" role="alert">
            {error}
          </span>
        ) : helperText ? (
          <span className="input-helper">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
