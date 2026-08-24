import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StyledButton = styled(motion.button)`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  padding: 0.875rem 1.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: 600;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
    box-shadow: ${({ theme }) => theme.shadows.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none !important;
  }

  ${({ variant, theme }) => variant === 'outline' && `
    background: transparent;
    border: 1px solid ${theme.colors.primary};
    color: ${theme.colors.primary};
    
    &:hover {
      background: ${theme.colors.primary}10;
      box-shadow: ${theme.shadows.primary};
    }
  `}

  ${({ variant, theme }) => variant === 'accent' && `
    background: ${theme.colors.accent};
    
    &:hover {
      background: ${theme.colors.accent}f0;
      box-shadow: ${theme.shadows.accent};
    }
  `}

  ${({ variant, theme }) => variant === 'danger' && `
    background: transparent;
    border: 1px solid ${theme.colors.danger};
    color: ${theme.colors.danger};
    
    &:hover {
      background: ${theme.colors.danger}10;
      box-shadow: 0 0 15px rgba(247, 90, 104, 0.4);
    }
  `}
`;

export const Button = ({ children, variant = 'primary', ...props }) => {
  return (
    <StyledButton
      variant={variant}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </StyledButton>
  );
};
