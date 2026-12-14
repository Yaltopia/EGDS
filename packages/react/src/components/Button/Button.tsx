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
  /** An icon before the label (on the left in left-to-right text). Decorative: hidden from screen readers. */
  iconStart?: ReactNode;
  /** An icon after the label (on the right in left-to-right text), such as an arrow for "Continue". */
  iconEnd?: ReactNode;
  /**
   * Show only the icon. The label stays in the button for screen readers and voice control, and
   * the button stays 44 by 44px. Use for well-known actions only (search, close, menu).
   */
  hideLabel?: boolean;
  /** The label. Always give one, even with `hideLabel`. */
  children: ReactNode;
}

/**
 * Accessible button. Defaults to `type="button"` so it never submits a form by accident.
 * Meets the 44px minimum target size and shows a high-visibility focus ring. Icons go before
 * (`iconStart`) or after (`iconEnd`) the label and follow the text direction, so in Arabic the
 * start icon sits on the right.
 */
export function Button({
  variant = 'primary',
  type = 'button',
  loading = false,
  iconStart,
  iconEnd,
  hideLabel = false,
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = [
    'egds-button',
    `egds-button--${variant}`,
    loading && 'egds-button--loading',
    hideLabel && 'egds-button--icon-only',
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
      {loading ? (
        <span className="egds-button__spinner" aria-hidden="true" />
      ) : (
        iconStart && (
          <span className="egds-button__icon" aria-hidden="true">
            {iconStart}
          </span>
        )
      )}
      <span
        className={
          hideLabel ? 'egds-button__label egds-button__label--hidden' : 'egds-button__label'
        }
      >
        {children}
      </span>
      {iconEnd && !hideLabel && (
        <span className="egds-button__icon egds-button__icon--end" aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </button>
  );
}
