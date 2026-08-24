import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const AuthContainer = styled.div`
  display: flex;
  height: 100vh;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.secondary};
  background-image: radial-gradient(circle at 10% 20%, ${({ theme }) => theme.colors.primary}10 0%, transparent 40%),
                    radial-gradient(circle at 90% 80%, ${({ theme }) => theme.colors.accent}15 0%, transparent 40%);
`;

const AuthCard = styled(motion.div)`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  padding: 3rem;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  width: 100%;
  max-width: 450px;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 1px solid ${({ theme }) => theme.colors.border}40;

  h1 {
    margin-bottom: 0.5rem;
    color: ${({ theme }) => theme.colors.primary};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SwitchMode = styled.div`
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 500;
    margin-left: 0.5rem;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../styles/theme';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <AuthContainer>
        <AuthCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Bem-vindo de volta!</h1>
          <p>Acesse sua conta para continuar aprendendo.</p>
          
          <Form onSubmit={handleSubmit}>
            <Input 
              label="E-mail" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
            />
            <Input 
              label="Senha" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
            {error && <span style={{color: '#e57373', fontSize: '0.875rem'}}>{error}</span>}
            <Button type="submit">Entrar</Button>
          </Form>
          
          <SwitchMode>
            Não tem uma conta? <Link to="/register">Cadastre-se</Link>
          </SwitchMode>
        </AuthCard>
      </AuthContainer>
    </ThemeProvider>
  );
};
