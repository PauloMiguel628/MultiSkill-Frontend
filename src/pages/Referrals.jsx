import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link, Gift, Award, Copy, Check, Share2, Rocket, Mail, Link2, MessagesSquare } from 'lucide-react';
import { Card } from '../components/Card';
import { useAuth } from '../context/AuthContext';

const Container = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 2rem;

  .titles {
    max-width: 600px;
    h1 {
      font-size: 1.75rem;
      margin-bottom: 0.5rem;
    }
    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 1rem;
      line-height: 1.5;
    }
  }
`;

const PointsBoard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .board-title {
    font-size: 0.875rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.text};
  }

  .points-cards {
    display: flex;
    gap: 0.5rem;
  }
`;

const PointCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}40;
  border-radius: 8px;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;

  .value {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 0.25rem;
  }

  .label {
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
`;

const Tab = styled.button`
  background: none;
  border: none;
  color: ${({ theme, active }) => active ? theme.colors.text : theme.colors.textSecondary};
  padding: 1rem 0;
  font-size: 1rem;
  font-weight: ${({ active }) => active ? 'bold' : 'normal'};
  border-bottom: 2px solid ${({ theme, active }) => active ? theme.colors.primary : 'transparent'};
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const ContentCard = styled(Card)`
  padding: 2.5rem;

  .sup-title {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    font-weight: bold;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  h2 {
    font-size: 1.75rem;
    margin-bottom: 2rem;
  }

  .share-controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2.5rem;
    flex-wrap: wrap;
    align-items: stretch;

    .select-wrapper {
      position: relative;
      flex: 1;
      min-width: 250px;
      max-width: 350px;

      select {
        width: 100%;
        height: 100%;
        min-height: 48px;
        appearance: none;
        background: #121214;
        border: 1px solid ${({ theme }) => theme.colors.border};
        border-radius: 8px;
        color: ${({ theme }) => theme.colors.text};
        padding: 0 1rem;
        font-size: 0.875rem;
        outline: none;
        cursor: pointer;
      }
    }

    .link-wrapper {
      flex: 2;
      min-width: 300px;
      display: flex;
      background: #121214;
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: 8px;
      overflow: hidden;

      input {
        flex: 1;
        background: none;
        border: none;
        color: ${({ theme }) => theme.colors.textSecondary};
        padding: 0 1rem;
        font-size: 0.875rem;
        outline: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      button {
        background: ${({ theme }) => theme.colors.primary};
        border: none;
        color: #FFF;
        padding: 0 1.25rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.2s;

        &:hover {
          opacity: 0.9;
        }
      }
    }
  }

  .social-share {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
    padding-bottom: 2.5rem;
    margin-bottom: 2.5rem;

    p {
      color: ${({ theme }) => theme.colors.text};
      font-size: 0.875rem;
    }

    .icons {
      display: flex;
      gap: 0.75rem;

      button {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: #202024;
        border: 1px solid ${({ theme }) => theme.colors.border}40;
        color: ${({ theme }) => theme.colors.text};
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          background: #323238;
        }
      }
    }
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;

    .info-item {
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: ${({ theme }) => theme.colors.primary}15;
        color: ${({ theme }) => theme.colors.primary};
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;
      }

      h4 {
        margin-bottom: 0.5rem;
        font-size: 1rem;
      }

      p {
        color: ${({ theme }) => theme.colors.textSecondary};
        font-size: 0.875rem;
        line-height: 1.5;
      }
    }
  }
`;

export const Referrals = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('indicacao');
  const [copied, setCopied] = useState(false);
  
  // Fake referral link generator based on user ID or email
  const referralId = user?.email?.split('@')[0] || 'convidado';
  const referralLink = `https://www.multiskill.com.br/referral/one?referral=${referralId}-09704&utm_source=platform`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Container
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeaderSection>
        <div className="titles">
          <h1>Indique e ganhe</h1>
          <p>Convide amigos, acumule pontos e troque por benefícios dentro da plataforma.</p>
        </div>
        
        <PointsBoard>
          <span className="board-title">Meus pontos:</span>
          <div className="points-cards">
            <PointCard>
              <span className="value">0</span>
              <span className="label">Pendentes ⓘ</span>
            </PointCard>
            <PointCard>
              <span className="value">0</span>
              <span className="label">Disponíveis ⓘ</span>
            </PointCard>
            <PointCard>
              <span className="value">0</span>
              <span className="label">Resgatados ⓘ</span>
            </PointCard>
          </div>
        </PointsBoard>
      </HeaderSection>

      <Tabs>
        <Tab active={activeTab === 'indicacao'} onClick={() => setActiveTab('indicacao')}>
          <Link size={18} /> Indicação
        </Tab>
        <Tab active={activeTab === 'premios'} onClick={() => setActiveTab('premios')}>
          <Gift size={18} /> Prêmios
        </Tab>
        <Tab active={activeTab === 'ranking'} onClick={() => setActiveTab('ranking')}>
          <Award size={18} /> Ranking
        </Tab>
      </Tabs>

      {activeTab === 'indicacao' && (
        <ContentCard>
          <div className="sup-title">COMPARTILHE SEU LINK</div>
          <h2>Convide pessoas e resgate prêmios incríveis</h2>

          <div className="share-controls">
            <div className="select-wrapper">
              <select>
                <option>MultiSkill ONE - Assinatura</option>
                <option>MultiSkill PRO - Assinatura</option>
              </select>
            </div>
            
            <div className="link-wrapper">
              <input type="text" readOnly value={referralLink} />
              <button onClick={handleCopy} title="Copiar link">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>

          <div className="social-share">
            <p>Compartilhe agora em suas redes sociais</p>
            <div className="icons">
              <button><MessagesSquare size={18} /></button>
              <button><Mail size={18} /></button>
              <button><Link2 size={18} /></button>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <div className="icon-circle"><Share2 size={20} /></div>
              <h4>Compartilhar</h4>
              <p>Compartilhe seu link para indicar pessoas.</p>
            </div>
            <div className="info-item">
              <div className="icon-circle"><Rocket size={20} /></div>
              <h4>Ganhe pontos</h4>
              <p>Após 15 dias de garantia da compra do indicado, seu ponto será liberado.</p>
            </div>
            <div className="info-item">
              <div className="icon-circle"><Gift size={20} /></div>
              <h4>Troque por prêmios</h4>
              <p>Acumule pontos suficientes e troque pelo item desejado.</p>
            </div>
          </div>
        </ContentCard>
      )}

      {activeTab === 'premios' && (
        <Card style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <Gift size={48} color="#8257E5" style={{ marginBottom: '1rem' }} />
          <h3>Catálogo de Prêmios</h3>
          <p style={{ color: '#a0a0a0', marginTop: '0.5rem' }}>Em breve você poderá trocar seus pontos por prêmios exclusivos.</p>
        </Card>
      )}

      {activeTab === 'ranking' && (
        <Card style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <Award size={48} color="#04D361" style={{ marginBottom: '1rem' }} />
          <h3>Ranking de Indicações</h3>
          <p style={{ color: '#a0a0a0', marginTop: '0.5rem' }}>Em breve você poderá comparar seu desempenho com o da comunidade.</p>
        </Card>
      )}

    </Container>
  );
};
