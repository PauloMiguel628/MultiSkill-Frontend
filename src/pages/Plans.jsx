import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Check, Info, ArrowUpRight } from 'lucide-react';
import { Card } from '../components/Card';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PlansContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: 4rem;
`;

const Header = styled.div`
  text-align: center;
  margin-top: 2rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.125rem;
  }
`

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const PlanCard = styled(Card)`
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: visible;
  border: 1px solid ${props => props.isPro ? props.theme.colors.primary : props.theme.colors.border + '40'};
  
  ${props => props.isPro && `
    box-shadow: 0 0 40px rgba(130, 87, 229, 0.1);
    border-color: ${props.theme.colors.accent}80;
  `}

  .badge {
    position: absolute;
    top: -12px;
    left: 24px;
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
    
  .plan-type {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
    
    &.current {
      display: inline-block;
      background: ${({ theme }) => theme.colors.tertiary};
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      margin-bottom: 1.5rem;
      align-self: flex-start;
    }
  }

  h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }

  .price {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.colors.text};
    
    span {
      font-size: 1rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-weight: 400;
    }
  }

  .desc {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
    line-height: 1.5;
    margin-bottom: 2rem;
  }

  .action-btn {
    width: 100%;
    padding: 1rem;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    font-weight: 600;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
    margin-bottom: 2.5rem;
    
    &.primary {
      background: ${({ theme }) => theme.colors.accent};
      color: white;
      
      form:hover {
        opacity: 0.9;
      }
    }
    
    &.secondary {
      background: ${({ theme }) => theme.colors.tertiary};
      color: ${({ theme }) => theme.colors.textSecondary};
      cursor: not-allowed;
    }
  }

  .features {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    
    .feature {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 0.875rem;
      line-height: 1.5;
      
      svg {
        flex-shrink: 0;
        margin-top: 2px;
        color: ${props => props.isPro ? props.theme.colors.primary : props.theme.colors.border};
      }
      
      &.active {
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }
`

const ComparisonSection = styled.div`
  margin-top: 2rem;
  
  .comp-header {
    text-align: center;
    margin-bottom: 3rem;
    
    h2 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    
    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 1rem;
    }
  }
`;

const Table = styled.div`
  width: 100%;
  
  .row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    padding: 1.5rem 1rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
    align-items: center;
    
    &:first-child {
      border-bottom: none;
      padding-bottom: 2rem;
      align-items: end;
    }
  }
  
  .col-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textSecondary};
    
    svg {
      color: ${({ theme }) => theme.colors.textSecondary};
      opacity: 0.5;
    }
  }
  
  .col-free {
    text-align: center;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  
  .col-pro {
    text-align: center;
    font-size: 0.875rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.tertiary}40;
    padding: 1.5rem 1rem;
    margin: -1.5rem -1rem;
    height: calc(100% + 3rem);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .row:first-child .col-pro {
    flex-direction: column;
    gap: 0.5rem;
    border-top-left-radius: ${({ theme }) => theme.borderRadius.lg};
    border-top-right-radius: ${({ theme }) => theme.borderRadius.lg};
    border-top: 1px solid ${({ theme }) => theme.colors.accent}40;
    border-left: 1px solid ${({ theme }) => theme.colors.accent}40;
    border-right: 1px solid ${({ theme }) => theme.colors.accent}40;
  }
  
  .row:not(:first-child) .col-pro {
    border-left: 1px solid ${({ theme }) => theme.colors.accent}40;
    border-right: 1px solid ${({ theme }) => theme.colors.accent}40;
  }
  
  .row:last-child .col-pro {
    border-bottom-left-radius: ${({ theme }) => theme.borderRadius.lg};
    border-bottom-right-radius: ${({ theme }) => theme.borderRadius.lg};
    border-bottom: 1px solid ${({ theme }) => theme.colors.accent}40;
  }

  .header-free {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    
    strong { color: ${({ theme }) => theme.colors.text}; }
    span { color: ${({ theme }) => theme.colors.textSecondary}; font-size: 0.75rem; }
    button {
      margin-top: 1rem;
      background: ${({ theme }) => theme.colors.tertiary};
      color: ${({ theme }) => theme.colors.textSecondary};
      border: none;
      padding: 0.5rem 2rem;
      border-radius: 4px;
      font-size: 0.75rem;
      cursor: not-allowed;
    }
  }

  .header-pro {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    
    strong { color: ${({ theme }) => theme.colors.text}; }
    span { color: ${({ theme }) => theme.colors.textSecondary}; font-size: 0.75rem; margin-bottom: 1rem; }
    button {
      background: ${({ theme }) => theme.colors.accent};
      color: white;
      border: none;
      padding: 0.5rem 2rem;
      border-radius: 4px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 90%;
      justify-content: center;
      
      &:hover {
        opacity: 0.9;
      }
    }
  }
`;

export const Plans = () => {
  const { user } = useAuth();
  return (
    <PlansContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Header>
        <h1>Escolha o plano ideal para a sua evolução</h1>
        <p>Compare o que você tem hoje com tudo o que o MultiSkill ONE desbloqueia.</p>
      </Header>

      <CardsContainer>
        <PlanCard>
          {!user?.isPro && <div className="plan-type current">SEU PLANO ATUAL</div>}
          <div className="plan-type">Acesso gratuito</div>
          <h2>Grátis</h2>
          <p className="desc">Acesso limitado - pra começar</p>
          
          <button className="action-btn secondary" disabled={user?.isPro}>{user?.isPro ? 'Plano Inferior' : 'Plano atual'}</button>
          
          <div className="features">
            <div className="feature active">
              <Check size={18} />
              <span>Cursos de entrada pra começar a programar</span>
            </div>
            <div className="feature active">
              <Check size={18} />
              <span>Novos cursos toda semana (catálogo em rotação)</span>
            </div>
          </div>
        </PlanCard>

        <PlanCard isPro>
            {user?.isPro ? <div className="plan-type current" style={{ backgroundColor: '#8257E520', color: '#8257E5' }}>SEU PLANO ATUAL</div> : <div className="badge">RECOMENDADO</div>}
            <div className="plan-type">MultiSkill ONE - Assinatura anual</div>
            <div className="price"><span>12x</span> R$ 183,08</div>
            <p className="desc">Tudo o que você precisa pra virar dev de verdade e conquistar sua vaga.</p>
            
            {user?.isPro ? (
              <button className="action-btn secondary" disabled style={{ opacity: 0.5, cursor: 'not-allowed', width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #323238', background: '#202024', color: '#C4C4CC', fontWeight: 'bold' }}>Você já é assinante</button>
            ) : (
              <Link to="/checkout" style={{textDecoration: 'none', width: '100%'}}>
                <button className="action-btn primary">
                  Quero assinar <ArrowUpRight size={20} />
                </button>
              </Link>
            )}
          
          <div className="features">
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>+22 formações completas, do zero ao avançado</span>
            </div>
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>+30 cursos no catalogo completo</span>
            </div>
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>+127 projetos reais pro portfólio</span>
            </div>
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>+96 certificações e +91 microcertificados</span>
            </div>
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>Tutor de IA + acompanhamento de carreira</span>
            </div>
            <div className="feature active">
              <Check size={18} color="#04D361" />
              <span>Mentorias e vagas com empresas parceiras</span>
            </div>
          </div>
        </PlanCard>
      </CardsContainer>

      <ComparisonSection>
        <div className="comp-header">
          <h2>Compare os planos</h2>
          <p>Veja em detalhes tudo o que cada plano inclui.</p>
        </div>
        
        <Table>
          <div className="row">
            <div className="col-title" style={{color: 'transparent'}}>APRENDER</div>
            <div className="col-free header-free">
              <strong>Acesso gratuito</strong>
              <span>Grátis</span>
              <button>Plano gratuito</button>
            </div>
            <div className="col-pro header-pro">
                <strong>MultiSkill ONE - Assinatura anual</strong>
                <span>12x R$ 183,08</span>
                {user?.isPro ? (
                  <button disabled style={{ width: '90%', opacity: 0.5, cursor: 'not-allowed', padding: '0.75rem', borderRadius: '4px', border: '1px solid #323238', background: '#202024', color: '#C4C4CC', fontWeight: 'bold' }}>
                    Você já é assinante
                  </button>
                ) : (
                  <Link to="/checkout" style={{textDecoration: 'none', width: '90%'}}>
                    <button style={{width: '100%'}}>Quero assinar <ArrowUpRight size={16} /></button>
                  </Link>
                )}
            </div>
          </div>
          
          <div className="row">
            <div className="col-title">Itens disponíveis no catálogo</div>
            <div className="col-free">Cursos de entrada</div>
            <div className="col-pro">+30 cursos</div>
          </div>
          
          <div className="row">
            <div className="col-title">Rotação semanal do catálogo <Info size={14} /></div>
            <div className="col-free">Curto prazo</div>
            <div className="col-pro">Acesso permanente</div>
          </div>
          
          <div className="row">
            <div className="col-title">Formações completas</div>
            <div className="col-free">—</div>
            <div className="col-pro">+22</div>
          </div>
          
          <div className="row">
            <div className="col-title">Trilhas de IA <Info size={14} /></div>
            <div className="col-free">—</div>
            <div className="col-pro"><Check size={18} color="#04D361" /></div>
          </div>
          
          <div className="row">
            <div className="col-title">Inglês técnico para devs <Info size={14} /></div>
            <div className="col-free">—</div>
            <div className="col-pro"><Check size={18} color="#04D361" /></div>
          </div>
          
          <div className="row">
            <div className="col-title">Limite de conteúdo</div>
            <div className="col-free">10h/sem · 2h/dia</div>
            <div className="col-pro">Sem limite</div>
          </div>
          
          <div className="row">
            <div className="col-title">Certificados</div>
            <div className="col-free">1 por conteúdo</div>
            <div className="col-pro">+96 certificações</div>
          </div>
        </Table>
      </ComparisonSection>
    </PlansContainer>
  );
};