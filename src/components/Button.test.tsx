import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Simple Button component for testing
const Button = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => {
  return <button onClick={onClick}>{children}</button>;
};

describe('Button Component', () => {
  it('renders button with correct text', () => {
    render(<Button onClick={() => {}}>Click Me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('handles user event click', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    const ButtonWithDisabled = ({ disabled }: { disabled: boolean }) => (
      <button disabled={disabled}>Disabled Button</button>
    );
    
    render(<ButtonWithDisabled disabled={true} />);
    const button = screen.getByRole('button', { name: /disabled button/i });
    
    expect(button).toBeDisabled();
  });
});
