import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import { HelloWorld } from '../index';

describe('UI Library Demo', () => {
  it('should render the hello message', () => {
    render(<HelloWorld />);
    expect(screen.getByText('Hello from UI Library!')).toBeInTheDocument();
  });

  it('should pass a basic sanity check', () => {
    expect(1 + 1).toBe(2);
  });
});
