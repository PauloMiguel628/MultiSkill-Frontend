import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { db } from '../db/db';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Search, Filter, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const CatalogContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  h1 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const FilterSection = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const Select = styled.select`
  background-color: ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.text};
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid transparent;
  outline: none;
  font-family: inherit;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const CourseCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  
  .cover {
    height: 160px;
    background-color: ${({ theme }) => theme.colors.tertiary};
    background-image: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}40, ${({ theme }) => theme.colors.accent}40);
    display: flex;
    align-items: center;
    justify-content: center;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;

    .tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      
      span {
        font-size: 0.75rem;
        padding: 0.25rem 0.5rem;
        border-radius: ${({ theme }) => theme.borderRadius.full};
        background-color: ${({ theme }) => theme.colors.primary}20;
        color: ${({ theme }) => theme.colors.primary};
        font-weight: 500;
        white-space: nowrap;
      }
    }

    h3 {
      font-size: 1.25rem;
      color: ${({ theme }) => theme.colors.text};
      line-height: 1.4;
    }

    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 0.875rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .footer {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid ${({ theme }) => theme.colors.border}40;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-size: 0.875rem;

      div {
        display: flex;
        align-items: center;
        gap: 0.25rem;
      }
    }
  }
`;

export const CourseCatalog = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      setSearchTerm(q);
    }
  }, [location.search]);

  useEffect(() => {
    const loadCourses = async () => {
      let query = db.courses.toCollection();
      const results = await query.toArray();
      setCourses(results);
    };
    loadCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel ? course.level === filterLevel : true;
    return matchesSearch && matchesLevel;
  });

  return (
    <CatalogContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <HeaderSection>
        <div>
          <h1>Catálogo de Cursos</h1>
          <p>Explore nossa biblioteca e desenvolva novas habilidades.</p>
        </div>
        <FilterSection>
          <div style={{ width: 250 }}>
            <Input 
              placeholder="Buscar por nome..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filterLevel} onChange={e => setFilterLevel(e.target.value)}>
            <option value="">Todos os níveis</option>
            <option value="beginner">Iniciante</option>
            <option value="intermediate">Intermediário</option>
            <option value="advanced">Avançado</option>
          </Select>
        </FilterSection>
      </HeaderSection>

      <CoursesGrid>
        {filteredCourses.map(course => (
          <div key={course.id} onClick={(e) => {
              if (course.isProOnly && !user?.isPro) {
                e.preventDefault();
                navigate('/planos');
              } else {
                navigate(`/cursos/${course.id}`);
              }
            }} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <CourseCard>
              <div className="cover">
                {course.coverImage ? (
                  <img 
                    src={course.coverImage} 
                    alt={course.title} 
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <span style={{color: 'white', opacity: 0.5}}>Sem Imagem</span>
                )}
              </div>
              <div className="content">
                <div className="tags">
                    {course.isProOnly ? (
                      <span style={{ backgroundColor: '#8257E520', color: '#8257E5', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>MultiSkill ONE</span>
                    ) : (
                      <span style={{ backgroundColor: '#04D36120', color: '#04D361', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Gratuito</span>
                    )}
                  <span>{course.category}</span>
                  <span style={{backgroundColor: '#3e595440', color: '#81c784'}}>
                    {course.level === 'beginner' ? 'Iniciante' : course.level === 'intermediate' ? 'Intermediário' : 'Avançado'}
                  </span>
                </div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="footer">
                  <div>
                    <Clock size={16} />
                    {Math.floor(course.duration / 60)}h {course.duration % 60}m
                  </div>
                  <div>Ver mais</div>
                </div>
              </div>
            </CourseCard>
          </div>
        ))}
        {filteredCourses.length === 0 && (
          <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#a0a0a0'}}>
            Nenhum curso encontrado.
          </div>
        )}
      </CoursesGrid>
    </CatalogContainer>
  );
};
