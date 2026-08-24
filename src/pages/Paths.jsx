import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { db } from '../db/db';
import { Card } from '../components/Card';
import { Compass, Book, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PathsContainer = styled(motion.div)`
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

const PathsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const PathCard = styled(Card)`
  display: flex;
  flex-direction: row;
  overflow: hidden;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    background-color: ${props => props.color || '#04D361'};
  }

  .visual {
    width: 250px;
    background-color: ${({ theme }) => theme.colors.tertiary};
    background-image: radial-gradient(circle at center, ${props => props.color}20 0%, transparent 70%);
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid ${({ theme }) => theme.colors.border};
    
    svg {
      color: ${props => props.color};
    }
  }

  .content {
    flex: 1;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;

    h2 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    
    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 1.125rem;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .meta {
      display: flex;
      gap: 2rem;
      align-items: center;

      .info {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: ${({ theme }) => theme.colors.text};
        font-weight: 500;
        
        svg {
          color: ${({ theme }) => theme.colors.textSecondary};
        }
      }

      a {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: ${props => props.color};
        font-weight: 600;
        transition: opacity 0.2s;
        
        &:hover {
          opacity: 0.8;
        }
      }
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    .visual { width: 100%; height: 150px; border-right: none; border-bottom: 1px solid ${({ theme }) => theme.colors.border}; }
  }
`;

export const Paths = () => {
  const [paths, setPaths] = useState([]);

  useEffect(() => {
    const loadPaths = async () => {
      const data = await db.paths.toArray();
      setPaths(data);
    };
    loadPaths();
  }, []);

  return (
    <PathsContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Header>
        <h1>Trilhas de Conhecimento</h1>
        <p>Jornadas completas criadas por especialistas para acelerar sua carreira.</p>
      </Header>

      <PathsList>
        {paths.map(path => (
          <PathCard key={path.id} color={path.color} whileHover={{ y: -5 }}>
            <div className="visual">
              <Compass size={64} />
            </div>
            <div className="content">
              <h2>{path.title}</h2>
              <p>{path.description}</p>
              
              <div className="meta">
                <div className="info">
                  <Book size={20} /> Formação Completa
                </div>
                <Link to="/cursos">
                  Ver cursos da trilha <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </PathCard>
        ))}
      </PathsList>
    </PathsContainer>
  );
};
