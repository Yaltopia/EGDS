// SPDX-License-Identifier: MIT
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual and semantic weight. Use one `primary` button per page section. */
  variant?: ButtonVariant;
  /**
   * The action is running (for example, the form is being sent). The button stays focusable,
   * announces itself as busy and ignores clicks, so people can't submit twice.
   */
  loading?: boolean;
  children: ReactNode;
}

/**
 * Accessible button. Defaults to `type="button"` so it never submits a form by accident.
 * Meets the 44px minimum target size and shows a high-visibility focus ring.
 */
export function Button({
  variant = 'primary',
  type = 'button',
  loading = false,
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = [
    'egds-button',
    `egds-button--${variant}`,
    loading && 'egds-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  return (
    <button
      type={type}
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || rest['aria-disabled'] || undefined}
      onClick={handleClick}
      {...rest}
    >
      {loading && <span className="egds-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
