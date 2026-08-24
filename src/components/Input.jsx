import React from 'react';
import styled from 'styled-components';

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

const Label = styled.label`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

const StyledInput = styled.input`
  background-color: ${({ theme }) => theme.colors.tertiary};
  border: 1px solid transparent;
  color: ${({ theme }) => theme.colors.text};
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 1rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.cardBackground};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary}80;
  }
`;

const ErrorText = styled.span`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.75rem;
  margin-top: 0.25rem;
`;

export const Input = React.forwardRef(({ label, error, ...props }, ref) => {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledInput ref={ref} {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
});

Input.displayName = 'Input';
