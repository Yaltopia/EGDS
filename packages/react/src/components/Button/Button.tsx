// SPDX-License-Identifier: MIT
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual and semantic weight. Use one `primary` button per page section. */
  variant?: ButtonVariant;
  children: ReactNode;
}

/**
 * Accessible button. Defaults to `type="button"` so it never submits a form by accident.
 * Meets the 44px minimum target size and shows a high-visibility focus ring.
 */
export function Button({
  variant = 'primary',
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = ['egds-button', `egds-button--${variant}`, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
