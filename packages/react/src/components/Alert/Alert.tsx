// SPDX-License-Identifier: MIT
import { useId, type HTMLAttributes, type ReactNode } from 'react';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: AlertTone;
  title: ReactNode;
  children?: ReactNode;
  /**
   * Announce to screen readers when inserted dynamically. Errors use `role="alert"`
   * (assertive); other tones use `role="status"` (polite).
   */
  live?: boolean;
}

/** A message box. Tone is conveyed by text and border as well as colour (WCAG 1.4.1). */
export function Alert({
  tone = 'info',
  title,
  children,
  live = false,
  className,
  ...rest
}: AlertProps) {
  const titleId = useId();
  const role = live ? (tone === 'error' ? 'alert' : 'status') : undefined;
  return (
    <div
      role={role}
      aria-labelledby={titleId}
      className={['egds-alert', `egds-alert--${tone}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <p id={titleId} className="egds-alert__title">
        {title}
      </p>
      {children ? <div className="egds-alert__body">{children}</div> : null}
    </div>
  );
}
