import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Play, Award, Zap, Compass, ArrowUpRight, Sparkles, Briefcase, MonitorPlay } from 'lucide-react';
import { db } from '../db/db';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

const DashboardContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;

const WelcomeHeader = styled.div`
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.125rem;
  }
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const UpgradeCard = styled(Card)`
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  border: 1px solid ${({ theme }) => theme.colors.accent}40;
  box-shadow: 0 0 40px rgba(130, 87, 229, 0.05);
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: ${({ theme }) => theme.colors.text};
  }
  
  .feature-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
    flex: 1;
    
    .feat {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 0.875rem;
      line-height: 1.5;
      
      svg {
        flex-shrink: 0;
        color: ${({ theme }) => theme.colors.accent};
      }
    }
  }
  
  .upgrade-btn {
    width: 100%;
    padding: 1rem;
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    border: none;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    cursor: pointer;
    font-size: 1rem;
    
    &:hover {
      opacity: 0.9;
    }
  }
`;

const ContinueLearningCard = styled(Card)`
  padding: 2.5rem;
  background-image: linear-gradient(135deg, ${({ theme }) => theme.colors.tertiary} 0%, ${({ theme }) => theme.colors.secondary} 100%);
  position: relative;
  overflow: hidden;
  border-left: 4px solid ${({ theme }) => theme.colors.primary};

  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, ${({ theme }) => theme.colors.primary}20 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  .content {
    position: relative;
    z-index: 1;

    h3 {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.primary};
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 1rem;
    }

    h2 {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      margin-bottom: 2rem;
      font-size: 1.125rem;
    }
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 1.5rem;
`;

const SmallStatCard = styled(Card)`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1rem;

  .icon-box {
    width: 56px;
    height: 56px;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    background-color: ${({ theme }) => theme.colors.tertiary};
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid ${({ theme }) => theme.colors.border};
    
    svg {
      color: ${({ theme }) => theme.colors.text};
    }
  }

  &.xp-card .icon-box {
    border-color: ${({ theme }) => theme.colors.accent}50;
    box-shadow: 0 0 15px ${({ theme }) => theme.colors.accent}20;
    svg { color: ${({ theme }) => theme.colors.accent}; }
  }

  &.courses-card .icon-box {
    border-color: ${({ theme }) => theme.colors.primary}50;
    box-shadow: 0 0 15px ${({ theme }) => theme.colors.primary}20;
    svg { color: ${({ theme }) => theme.colors.primary}; }
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    h4 {
      font-size: 1.75rem;
    }
    span {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.textSecondary};
    }
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const PathsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const PathCard = styled(Card)`
  padding: 1.5rem;
  transition: all 0.2s ease;
  cursor: pointer;

  .icon {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.tertiary};
  }

  h3 {
    margin-bottom: 0.5rem;
    font-size: 1.25rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
    line-height: 1.5;
  }
`;

export const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ enrollments: 0, completed: 0 });
  const [paths, setPaths] = useState([]);
  const [nextCourse, setNextCourse] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (user) {
        const enrollments = await db.enrollments.where('userId').equals(user.id).toArray();
        const completed = enrollments.filter(e => e.progress === 100).length;
        
        setStats({
          enrollments: enrollments.length,
          completed
        });

        const pathsData = await db.paths.limit(3).toArray();
        setPaths(pathsData);

        // Fetch last enrolled course for "Continue Learning"
        if (enrollments.length > 0) {
          const lastEnrolled = enrollments[enrollments.length - 1];
          const course = await db.courses.get(lastEnrolled.courseId);
          if (course) {
            setNextCourse(course);
          }
        } else {
          // Fallback to the first available course
          const firstCourse = await db.courses.toCollection().first();
          if (firstCourse) setNextCourse(firstCourse);
        }
      }
    };
    fetchDashboardData();
  }, [user]);

  return (
    <DashboardContainer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <WelcomeHeader>
        <h1>Bora codar, {user?.name.split(' ')[0]}!</h1>
        <p>O seu próximo nível na programação começa aqui.</p>
      </WelcomeHeader>

      <TopGrid>
        <ContinueLearningCard>
          <div className="content">
            <h3>Continue Estudando</h3>
            {nextCourse ? (
              <>
                <h2>{nextCourse.title}</h2>
                <p>Retome de onde você parou.</p>
                <Link to={`/player/${nextCourse.id}/${nextCourse.modules[0]?.lessons[0]?.id || 1}`}>
                  <Button>
                    <Play size={18} fill="currentColor" /> Continuar Aula
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <h2>Explore Novos Horizontes</h2>
                <p>Nenhum curso em andamento.</p>
                <Link to="/cursos">
                  <Button>Descobrir Cursos</Button>
                </Link>
              </>
            )}
          </div>
        </ContinueLearningCard>

        <StatsGrid>
          <SmallStatCard className="xp-card">
            <div className="icon-box"><Zap size={24} /></div>
            <div className="info">
              <h4>{user?.xp || 0}</h4>
              <span>XP Acumulado</span>
            </div>
          </SmallStatCard>
          <SmallStatCard className="courses-card">
            <div className="icon-box"><Award size={24} /></div>
            <div className="info">
              <h4>{stats.completed}</h4>
              <span>Formações Concluídas</span>
            </div>
          </SmallStatCard>
        </StatsGrid>
      </TopGrid>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <UpgradeCard style={{ flex: '0 1 450px' }}>
          <h2>Faça um upgrade</h2>
          <div className="feature-list">
            <div className="feat">
              <MonitorPlay size={20} />
              Acesso a todos os conteúdos do catálogo
            </div>
            <div className="feat">
              <Sparkles size={20} />
              MultiSkill para dúvidas e suporte
            </div>
            <div className="feat">
              <Award size={20} />
              Certificados ilimitados
            </div>
            <div className="feat">
              <Briefcase size={20} />
              Mentorias de carreira e divulgação personalizada de vagas de parceiros
            </div>
          </div>
          <Link to="/planos" style={{textDecoration: 'none'}}>
            <button className="upgrade-btn">
              Quero assinar <ArrowUpRight size={20} />
            </button>
          </Link>
        </UpgradeCard>
      </div>

      <div>
        <SectionTitle><Compass size={24} /> Descubra Trilhas de Conhecimento</SectionTitle>
        <PathsGrid>
          {paths.map((path) => (
            <Link key={path.id} to={`/trilhas`}>
              <PathCard whileHover={{ y: -5 }}>
                <div className="icon" style={{ color: path.color }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
              </PathCard>
            </Link>
          ))}
        </PathsGrid>
      </div>
    </DashboardContainer>
  );
};
