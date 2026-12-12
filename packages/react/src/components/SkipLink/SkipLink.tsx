// SPDX-License-Identifier: MIT
import type { AnchorHTMLAttributes } from 'react';

export interface SkipLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** id of the main content element, without `#`. */
  targetId?: string;
  /** Link text; translate it for the page language, e.g. "ወደ ዋናው ይዘት ይዝለሉ". */
  children?: string;
}

/** First focusable element on every page (WCAG 2.4.1 Bypass Blocks). Hidden until focused. */
export function SkipLink({
  targetId = 'main-content',
  children = 'Skip to main content',
  className,
  ...rest
}: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={['egds-skip-link', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </a>
  );
}
