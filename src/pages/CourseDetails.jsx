import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../db/db';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Clock, Book, User, Play, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const DetailsContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const HeroSection = styled.div`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 2rem;
  display: flex;
  gap: 3rem;
  border: 1px solid ${({ theme }) => theme.colors.border}40;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  .tags {
    display: flex;
    gap: 0.5rem;
    
    span {
      font-size: 0.875rem;
      padding: 0.25rem 0.75rem;
      border-radius: ${({ theme }) => theme.borderRadius.full};
      background-color: ${({ theme }) => theme.colors.primary}20;
      color: ${({ theme }) => theme.colors.primary};
      font-weight: 500;
    }
  }

  h1 {
    font-size: 2.5rem;
    line-height: 1.2;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.125rem;
    line-height: 1.6;
  }

  .meta {
    display: flex;
    gap: 2rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    
    div {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  }
`;

const CoverImage = styled.div`
  width: 400px;
  height: 250px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-image: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}40, ${({ theme }) => theme.colors.accent}40);
  background-color: ${({ theme }) => theme.colors.tertiary};
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ModuleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ModuleCard = styled(Card)`
  padding: 2rem;

  h3 {
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.colors.text};
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    li {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem;
      background-color: ${({ theme }) => theme.colors.tertiary};
      border-radius: ${({ theme }) => theme.borderRadius.md};
      color: ${({ theme }) => theme.colors.textSecondary};

      .lesson-title {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
    }
  }
`;

const SidebarInfo = styled(Card)`
  padding: 2rem;
  height: fit-content;

  h3 {
    margin-bottom: 1rem;
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

export const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);

  useEffect(() => {
    const fetchCourseAndEnrollment = async () => {
      const courseData = await db.courses.get(parseInt(id));
      if (courseData && courseData.isProOnly && !user?.isPro) {
          navigate('/planos');
          return;
        }
        setCourse(courseData);

      if (user && courseData) {
        const enr = await db.enrollments.where({ userId: user.id, courseId: courseData.id }).first();
        setEnrollment(enr);
      }
    };
    fetchCourseAndEnrollment();
  }, [id, user]);

  const handleEnrollOrContinue = async () => {
    if (!enrollment) {
      const newEnrollment = {
        userId: user.id,
        courseId: course.id,
        progress: 0,
        completedLessons: [],
        startedAt: new Date().toISOString()
      };
      await db.enrollments.add(newEnrollment);
    }
    
    // Find first lesson or first uncompleted
    const firstModule = course.modules[0];
    const firstLesson = firstModule?.lessons[0];
    if (firstLesson) {
      navigate(`/player/${course.id}/${firstLesson.id}`);
    }
  };

  if (!course) return <div>Carregando...</div>;

  return (
    <DetailsContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection>
        <Info>
          <div className="tags">
            <span>{course.category}</span>
            <span style={{backgroundColor: '#3e595440', color: '#81c784'}}>
              {course.level === 'beginner' ? 'Iniciante' : course.level === 'intermediate' ? 'Intermediário' : 'Avançado'}
            </span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          
          <div className="meta">
            <div><Clock size={18} /> {Math.floor(course.duration / 60)}h {course.duration % 60}m</div>
            <div><User size={18} /> {course.instructor}</div>
            <div><Book size={18} /> {course.modules.length} Módulos</div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <Button onClick={handleEnrollOrContinue} style={{ padding: '1rem 2rem' }}>
              {enrollment ? 'Continuar Curso' : 'Matricular-se Agora'}
            </Button>
          </div>
        </Info>
        <CoverImage>
          {course.coverImage && (
            <img 
              src={course.coverImage} 
              alt={course.title} 
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
        </CoverImage>
      </HeroSection>

      <ContentGrid>
        <ModuleList>
          <h2>Ementa do Curso</h2>
          {course.modules.map((mod, index) => (
            <ModuleCard key={index}>
              <h3>Módulo {index + 1}: {mod.moduleTitle}</h3>
              <ul>
                {mod.lessons.map(lesson => {
                  const isCompleted = enrollment?.completedLessons?.includes(lesson.id);
                  return (
                    <li key={lesson.id}>
                      <div className="lesson-title">
                        {isCompleted ? <CheckCircle size={16} color="#81c784" /> : <Play size={16} />}
                        <span style={{color: isCompleted ? '#81c784' : 'inherit'}}>{lesson.title}</span>
                      </div>
                      <span>{lesson.duration}m</span>
                    </li>
                  )
                })}
              </ul>
            </ModuleCard>
          ))}
        </ModuleList>

        <SidebarInfo>
          <h3>Pré-requisitos</h3>
          <p>{course.prerequisites || 'Nenhum pré-requisito necessário. Vontade de aprender!'}</p>
          
          <h3 style={{marginTop: '2rem'}}>Sobre o Instrutor</h3>
          <p>{course.instructor}</p>
        </SidebarInfo>
      </ContentGrid>
    </DetailsContainer>
  );
};
