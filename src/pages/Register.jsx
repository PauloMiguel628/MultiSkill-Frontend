import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { CheckCircle, X } from 'lucide-react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../styles/theme';

const AuthContainer = styled.div`
  display: flex;
  height: 100vh;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.secondary};
  background-image: radial-gradient(circle at 90% 20%, ${({ theme }) => theme.colors.primary}10 0%, transparent 40%),
                    radial-gradient(circle at 10% 80%, ${({ theme }) => theme.colors.accent}15 0%, transparent 40%);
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

// Modal Styles
const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(5px);
`;

const ModalContent = styled(motion.div)`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid ${({ theme }) => theme.colors.primary}50;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 3rem;
  width: 90%;
  max-width: 400px;
  text-align: center;
  position: relative;
  box-shadow: 0 0 40px rgba(4, 211, 97, 0.2);

  .close-btn {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: transparent;
    border: none;
    cursor: pointer;
    &:hover { color: ${({ theme }) => theme.colors.text}; }
  }

  .icon-container {
    width: 80px;
    height: 80px;
    background: ${({ theme }) => theme.colors.primary}20;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: ${({ theme }) => theme.colors.primary};
    
    svg {
      width: 40px;
      height: 40px;
    }
  }

  h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
    line-height: 1.5;
    font-size: 0.95rem;
  }
`;

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      setShowSuccessModal(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoToLogin = () => {
    setShowSuccessModal(false);
    navigate('/login');
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <AuthContainer>
        <AuthCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Crie sua conta</h1>
          <p>Junte-se à MultiSkill e impulsione sua carreira.</p>
          
          <Form onSubmit={handleSubmit}>
            <Input 
              label="Nome" 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome completo"
              required
            />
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
              placeholder="Mínimo 6 caracteres"
              required
              minLength={6}
            />
            {error && <span style={{color: '#e57373', fontSize: '0.875rem'}}>{error}</span>}
            <Button type="submit">Cadastrar</Button>
          </Form>
          
          <SwitchMode>
            Já tem uma conta? <Link to="/login">Entrar</Link>
          </SwitchMode>
        </AuthCard>
      </AuthContainer>

      <AnimatePresence>
        {showSuccessModal && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ModalContent
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
            >
              <button className="close-btn" onClick={handleGoToLogin}>
                <X size={24} />
              </button>
              <div className="icon-container">
                <CheckCircle fill="currentColor" color="#121214" />
              </div>
              <h2>Bem-vindo à MultiSkill!</h2>
              <p>Sua conta foi criada com sucesso. Faça seu login para dar o primeiro passo em sua nova jornada.</p>
              
              <Button style={{width: '100%'}} onClick={handleGoToLogin}>
                Fazer Login
              </Button>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
};
