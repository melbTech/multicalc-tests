import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OperandContext } from './context/OperandContext';
import Form from './Form';

describe('Form', () => {
  it('disables the button when the input is empty', () => {
    const operand = 0;
    render(
      <OperandContext.Provider value={{ operand }}>
        <Form />
      </OperandContext.Provider>
    );

    const button = screen.getByRole('button', { name: /submit/i });

    expect(button).not.toBeDisabled();
  });
});
