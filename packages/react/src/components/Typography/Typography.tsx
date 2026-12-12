// SPDX-License-Identifier: MIT
import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(' ');

export type HeadingLevel = 1 | 2 | 3 | 4;
export type HeadingSize = 'xl' | 'lg' | 'md' | 'sm';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** The heading level in the document outline. Never skip a level. */
  level: HeadingLevel;
  /** The visual size, when it must differ from the level. Defaults to the size of the level. */
  size?: HeadingSize;
  /** A short line above the heading (the section or step), read as part of it. */
  caption?: ReactNode;
  children: ReactNode;
}

const SIZE_OF: Record<HeadingLevel, HeadingSize> = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'sm' };

/** A page or section heading. The level sets the outline; the size only sets the look. */
export function Heading({ level, size, caption, className, children, ...rest }: HeadingProps) {
  const Tag = `h${level}` as ElementType;
  return (
    <Tag
      className={cx('egds-heading', `egds-heading--${size ?? SIZE_OF[level]}`, className)}
      {...rest}
    >
      {caption ? <span className="egds-heading__caption">{caption}</span> : null}
      {children}
    </Tag>
  );
}

export type TextVariant = 'lead' | 'body' | 'small';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** lead: the first paragraph of a page; body: running text; small: notes and captions. */
  variant?: TextVariant;
  /** Secondary colour, for supporting text. Still 4.5:1 or more. */
  muted?: boolean;
  /** The element to render. Defaults to a paragraph. */
  as?: 'p' | 'span' | 'div';
  children: ReactNode;
}

/** Running text at the system's sizes, with line height for Ethiopic and Latin script. */
export function Text({
  variant = 'body',
  muted = false,
  as: Tag = 'p',
  className,
  children,
  ...rest
}: TextProps) {
  return (
    <Tag
      className={cx('egds-text', `egds-text--${variant}`, muted && 'egds-text--muted', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Opens in a new tab: adds rel="noopener noreferrer" and says so to screen readers. */
  external?: boolean;
  /** Text read after the link text when external, in the page language. */
  newTabLabel?: string;
  children: ReactNode;
}

/** A text link: underlined, the link colour, a ring on focus. */
export function Link({
  external = false,
  newTabLabel = '(opens in a new tab)',
  className,
  children,
  ...rest
}: LinkProps) {
  return (
    <a
      className={cx('egds-link', className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {external ? (
        <>
          {' '}
          <span className="egds-visually-hidden">{newTabLabel}</span>
        </>
      ) : null}
    </a>
  );
}

export interface ListProps extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  /** bullet: no order; number: steps in order; plain: no markers. */
  variant?: 'bullet' | 'number' | 'plain';
  children: ReactNode;
}

/** A list with the system's spacing. */
export function List({ variant = 'bullet', className, children, ...rest }: ListProps) {
  const Tag = variant === 'number' ? 'ol' : 'ul';
  return (
    <Tag className={cx('egds-list', `egds-list--${variant}`, className)} {...rest}>
      {children}
    </Tag>
  );
}
