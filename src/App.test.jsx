import { expect, test } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('reveals the selected section from the navigation', () => {
  const { container } = render(<App />);

  expect(container.querySelector('.section-1').getAttribute('aria-hidden')).toBe('false');
  expect(container.querySelector('.section-1').classList.contains('is-visible')).toBe(true);
  expect(screen.getByRole('heading', { name: 'Mohd Sanusi Yaakub' })).toBeDefined();
  expect(
    screen.getByText('Senior Full Stack Engineer | Technical Lead | Solution Architect'),
  ).toBeDefined();

  const secondSectionButton = screen.getByRole('button', { name: 'Work Experience' });

  fireEvent.click(secondSectionButton);

  expect(container.querySelector('.section-1').getAttribute('aria-hidden')).toBe('true');
  const secondSection = container.querySelector('.section-2');
  expect(secondSection.getAttribute('aria-hidden')).toBe('false');
  expect(secondSection.classList.contains('is-visible')).toBe(true);
  expect(secondSectionButton.getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByText('TFP Retail Sdn Bhd')).toBeDefined();

  fireEvent.click(screen.getByRole('button', { name: 'Skills' }));
  expect(screen.getByText('Solution Architecture')).toBeDefined();
  expect(screen.getByText('AI Agents')).toBeDefined();
});

test('swiping moves the current section over the adjacent section and wraps', () => {
  const { container } = render(<App />);
  const app = container.querySelector('.App');
  const firePointer = (type, x, y = 100) => {
    act(() => {
      app.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: x, clientY: y }));
    });
  };

  const completeTransition = (section) => {
    const transitionEnd = new Event('transitionend', { bubbles: true });
    Object.defineProperty(transitionEnd, 'propertyName', { value: 'transform' });
    act(() => section.dispatchEvent(transitionEnd));
  };

  const swipe = (startX, endX) => {
    firePointer('pointerdown', startX);
    firePointer('pointermove', (startX + endX) / 2);
    firePointer('pointerup', endX, 105);
    completeTransition(container.querySelector('.is-exit'));
  };

  firePointer('pointerdown', 250);
  firePointer('pointermove', 210);
  expect(container.querySelector('.section-1').classList.contains('is-drag')).toBe(true);
  expect(container.querySelector('.section-2').classList.contains('is-preview')).toBe(true);
  expect(container.querySelector('.section-1').style.getPropertyValue('--swipe-offset')).toBe(
    '-40px',
  );

  firePointer('pointerup', 180, 105);
  expect(container.querySelector('.section-1').classList.contains('is-exit')).toBe(true);
  expect(container.querySelector('.section-1').style.getPropertyValue('--swipe-offset')).toBe(
    '-100vw',
  );
  completeTransition(container.querySelector('.section-1'));
  expect(container.querySelector('.section-2').getAttribute('aria-hidden')).toBe('false');

  swipe(180, 250);
  expect(container.querySelector('.section-1').getAttribute('aria-hidden')).toBe('false');

  swipe(180, 250);
  expect(container.querySelector('.section-4').getAttribute('aria-hidden')).toBe('false');

  swipe(250, 180);
  expect(container.querySelector('.section-1').getAttribute('aria-hidden')).toBe('false');
});

test('opens the selected project gallery in a modal and closes it', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
  fireEvent.click(screen.getByRole('button', { name: 'View Northstar Commerce project' }));

  const dialog = screen.getByRole('dialog', { name: 'Northstar Commerce project gallery' });
  expect(dialog).toBeDefined();
  expect(within(dialog).getAllByRole('img')).toHaveLength(3);
  expect(
    within(dialog).getByRole('img', { name: 'Customer completing an online purchase' }),
  ).toBeDefined();

  fireEvent.click(screen.getByRole('button', { name: 'Close project gallery' }));
  expect(screen.queryByRole('dialog')).toBeNull();
});
