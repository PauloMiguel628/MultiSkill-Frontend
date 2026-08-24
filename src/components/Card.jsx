import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StyledCard = styled(motion.div)`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: relative;
  
  /* Resolvendo bug de renderização no scroll (hardware acceleration) */
  transform: translateZ(0);
  will-change: transform;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent}50;
    box-shadow: 0 4px 30px rgba(130, 87, 229, 0.1);
    transform: translateY(-2px);
  }
`;

export const Card = ({ children, ...props }) => {
  return (
    <StyledCard
      {...props}
    >
      {children}
    </StyledCard>
  );
};
