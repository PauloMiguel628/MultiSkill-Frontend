import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../db/db';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Code, Zap, CheckCircle, Link, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ChallengesContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const Header = styled.div`
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.125rem;
  }
`;

const ChallengeCard = styled(Card)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    
    h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;

      svg { color: ${({ theme }) => theme.colors.primary}; }
    }

    .xp-badge {
      background: ${({ theme }) => theme.colors.accent}20;
      color: ${({ theme }) => theme.colors.accent};
      padding: 0.5rem 1rem;
      border-radius: ${({ theme }) => theme.borderRadius.full};
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }

  .requirements {
    background-color: ${({ theme }) => theme.colors.background};
    padding: 1.5rem;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    border: 1px solid ${({ theme }) => theme.colors.border};

    h4 {
      margin-bottom: 1rem;
    }

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;

      li {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: ${({ theme }) => theme.colors.textSecondary};
        
        svg {
          color: ${({ theme }) => theme.colors.success};
        }
      }
    }
  }
`;

const SubmissionArea = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  margin-top: 1rem;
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
  border: 1px solid ${({ theme }) => theme.colors.accent}50;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 3rem;
  width: 90%;
  max-width: 450px;
  text-align: center;
  position: relative;
  box-shadow: 0 0 40px rgba(130, 87, 229, 0.2);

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
    background: ${({ theme }) => theme.colors.accent}20;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: ${({ theme }) => theme.colors.accent};
    
    svg {
      width: 40px;
      height: 40px;
    }
  }

  h2 {
    font-size: 1.75rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
    line-height: 1.5;
  }
`;

export const Challenges = () => {
  const { addXP } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);

  useEffect(() => {
    const loadChallenges = async () => {
      const data = await db.challenges.toArray();
      setChallenges(data);
    };
    loadChallenges();
  }, []);

  const handleSubmit = (challengeId, xp) => {
    if (!submissions[challengeId]) {
      addXP(xp);
      setSubmissions({ ...submissions, [challengeId]: true });
      setEarnedXP(xp);
      setShowModal(true);
    }
  };

  return (
    <>
      <ChallengesContainer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Header>
          <h1>Desafios Práticos</h1>
          <p>Coloque a mão na massa, construa seu portfólio e ganhe XP.</p>
        </Header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {challenges.map(challenge => (
            <ChallengeCard key={challenge.id}>
              <div className="header">
                <div>
                  <h3><Code size={24} /> {challenge.title}</h3>
                  <span style={{color: '#a0a0a0', fontSize: '0.875rem', textTransform: 'uppercase'}}>
                    Nível: {challenge.level}
                  </span>
                </div>
                <div className="xp-badge">
                  <Zap size={18} fill="currentColor" />
                  +{challenge.xpReward} XP
                </div>
              </div>

              <p>{challenge.description}</p>

              <div className="requirements">
                <h4>Requisitos do Projeto</h4>
                <ul>
                  {challenge.requirements?.map((req, i) => (
                    <li key={i}><CheckCircle size={16} /> {req}</li>
                  ))}
                </ul>
              </div>

              {submissions[challenge.id] ? (
                <div style={{color: '#04D361', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600}}>
                  <CheckCircle size={20} /> Desafio Concluído!
                </div>
              ) : (
                <SubmissionArea>
                  <div style={{ flex: 1 }}>
                    <Input placeholder="URL do repositório no GitHub" />
                  </div>
                  <Button onClick={() => handleSubmit(challenge.id, challenge.xpReward)}>
                    <Link size={18} /> Enviar
                  </Button>
                </SubmissionArea>
              )}
            </ChallengeCard>
          ))}
        </div>
      </ChallengesContainer>

      <AnimatePresence>
        {showModal && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <ModalContent
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
              <div className="icon-container">
                <Zap fill="currentColor" />
              </div>
              <h2>Desafio Concluído!</h2>
              <p>Parabéns por finalizar mais um desafio. Seu código foi validado com sucesso.</p>
              
              <div style={{
                background: '#202024',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '2rem',
                display: 'inline-block'
              }}>
                <span style={{ color: '#8257E5', fontWeight: 'bold', fontSize: '1.25rem'}}>+{earnedXP} XP</span>
              </div>

              <Button style={{width: '100%'}} onClick={() => setShowModal(false)}>
                Continuar Jornada
              </Button>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </>
  );
};
