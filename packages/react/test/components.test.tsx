// SPDX-License-Identifier: MIT
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert, Button, SkipLink } from '../src/index.js';
import { expectNoA11yViolations } from './axe.js';

describe('Button', () => {
  it('defaults to type="button" and fires onClick from the keyboard', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>ቀጥል / Continue</Button>);
    const button = screen.getByRole('button', { name: 'ቀጥል / Continue' });
    expect(button).toHaveAttribute('type', 'button');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('ignores clicks and announces itself as busy while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        ላክ / Send
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'ላክ / Send' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled(); // still focusable, so the focus isn't lost mid-submit
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('has no axe violations in any variant', async () => {
    const { container } = render(
      <>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Delete</Button>
        <Button loading>Sending</Button>
        <Button disabled>Unavailable</Button>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('SkipLink', () => {
  it('links to the main content landmark and accepts translated text', async () => {
    const { container } = render(
      <>
        <SkipLink>ወደ ዋናው ይዘት ይዝለሉ</SkipLink>
        <main id="main-content">content</main>
      </>,
    );
    expect(screen.getByRole('link', { name: 'ወደ ዋናው ይዘት ይዝለሉ' })).toHaveAttribute(
      'href',
      '#main-content',
    );
    await expectNoA11yViolations(container);
  });
});

describe('Alert', () => {
  it('uses role="alert" only for live errors', () => {
    const { rerender } = render(<Alert tone="error" title="Error" live />);
    expect(screen.getByRole('alert')).toHaveAccessibleName('Error');
    rerender(<Alert tone="success" title="Saved" live />);
    expect(screen.getByRole('status')).toHaveAccessibleName('Saved');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <Alert tone="warning" title="ማስጠንቀቂያ">
        Your application expires in 3 days.
      </Alert>,
    );
    await expectNoA11yViolations(container);
  });
});
