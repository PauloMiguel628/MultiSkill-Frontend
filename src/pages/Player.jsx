import React, { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../db/db';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import ReactPlayer from 'react-player';
import { CheckCircle, Circle, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import { generateCertificate } from '../utils/generateCertificate';

const PlayerContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 1.5rem;
  height: calc(100vh - 120px);

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const VideoWrapper = styled(Card)`
  aspect-ratio: 16/9;
  overflow: hidden;
  position: relative;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  
  .react-player {
    position: absolute;
    top: 0;
    left: 0;
  }
`;

const Controls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border}40;
`;

const NotesSection = styled(Card)`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;

  h3 {
    margin-bottom: 1rem;
  }

  textarea {
    flex: 1;
    background-color: ${({ theme }) => theme.colors.tertiary};
    border: 1px solid ${({ theme }) => theme.colors.border}40;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    color: ${({ theme }) => theme.colors.text};
    padding: 1rem;
    resize: none;
    outline: none;
    font-family: inherit;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const Sidebar = styled(Card)`
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .header {
    padding: 1.5rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
    
    h3 {
      font-size: 1.125rem;
    }
    
    .progress-bar {
      height: 6px;
      background-color: ${({ theme }) => theme.colors.tertiary};
      border-radius: 3px;
      margin-top: 1rem;
      overflow: hidden;

      .fill {
        height: 100%;
        background-color: ${({ theme }) => theme.colors.primary};
        transition: width 0.3s ease;
      }
    }
  }

  .modules {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
`;

const ModuleItem = styled.div`
  h4 {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: ${({ theme }) => theme.borderRadius.md};
      cursor: pointer;
      transition: background-color 0.2s;
      
      &:hover {
        background-color: ${({ theme }) => theme.colors.tertiary};
      }

      &.active {
        background-color: ${({ theme }) => theme.colors.primary}20;
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
`;

export const Player = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [noteContent, setNoteContent] = useState('');
  
  const notesTimeoutRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      const c = await db.courses.get(parseInt(courseId));
      if (c) {
        setCourse(c);
        
        // Find lesson
        let foundLesson = null;
        c.modules.forEach(m => {
          const l = m.lessons.find(ls => ls.id === parseInt(lessonId));
          if (l) foundLesson = l;
        });
        setCurrentLesson(foundLesson);

        if (user) {
          const enr = await db.enrollments.where({ userId: user.id, courseId: c.id }).first();
          if (enr) setEnrollment(enr);
          
          // Load notes
          const note = await db.notes.where({ userId: user.id, courseId: c.id, lessonId: parseInt(lessonId) }).first();
          setNoteContent(note ? note.content : '');
        }
      } else {
        // Fallback se o curso nćo existir
        navigate('/dashboard');
      }
    };
    fetchData();
  }, [courseId, lessonId, user]);

  const handleNoteChange = (e) => {
    const content = e.target.value;
    setNoteContent(content);

    if (notesTimeoutRef.current) clearTimeout(notesTimeoutRef.current);
    notesTimeoutRef.current = setTimeout(async () => {
      if (user && course && currentLesson) {
        const existing = await db.notes.where({ userId: user.id, courseId: course.id, lessonId: currentLesson.id }).first();
        if (existing) {
          await db.notes.update(existing.id, { content });
        } else {
          await db.notes.add({ userId: user.id, courseId: course.id, lessonId: currentLesson.id, content, createdAt: new Date().toISOString() });
        }
      }
    }, 1000); // debounce 1s
  };

  const markLessonComplete = async () => {
    if (enrollment && currentLesson) {
      const isCompleted = enrollment.completedLessons.includes(currentLesson.id);
      let newCompleted = [...enrollment.completedLessons];
      
      if (!isCompleted) {
        newCompleted.push(currentLesson.id);
      }

      // Calculate new progress
      const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      const progress = Math.round((newCompleted.length / totalLessons) * 100);

      const updateData = { completedLessons: newCompleted, progress };
      if (progress === 100 && enrollment.progress !== 100) {
        updateData.completedAt = new Date().toISOString();
      }

      await db.enrollments.update(enrollment.id, updateData);
      setEnrollment({ ...enrollment, ...updateData });
    }
  };

  const handleLessonChange = (newLessonId) => {
    navigate(`/player/${courseId}/${newLessonId}`);
  };

  const handleDownloadCertificate = () => {
    generateCertificate(user, course, enrollment?.completedAt);
  };

  if (!course || !currentLesson) return <div>Carregando player...</div>;

  const isCompleted = enrollment?.completedLessons?.includes(currentLesson.id);

  return (
    <PlayerContainer>
      <MainContent>
        <VideoWrapper>
          <ReactPlayer 
            className="react-player" 
            url={currentLesson.videoUrl} 
            width="100%" 
            height="100%" 
            controls 
            onEnded={markLessonComplete}
          />
        </VideoWrapper>

        <Controls>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Button variant={isCompleted ? 'outline' : 'primary'} onClick={markLessonComplete}>
              {isCompleted ? (
                <><CheckCircle size={18} /> Concluída</>
              ) : (
                'Marcar como concluída'
              )}
            </Button>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
             {/* Simple logic for next/prev: could be improved by tracking index */}
             <Button variant="outline" disabled><ArrowLeft size={18} /> Anterior</Button>
             <Button variant="outline" disabled>Próxima <ArrowRight size={18} /></Button>
          </div>
        </Controls>

        <NotesSection>
          <h3>Anotações da Aula</h3>
          <textarea 
            placeholder="Digite suas anotações aqui... Elas são salvas automaticamente."
            value={noteContent}
            onChange={handleNoteChange}
          />
        </NotesSection>
      </MainContent>

      <Sidebar>
        <div className="header">
          <h3>{course.title}</h3>
          <div className="progress-bar">
            <div className="fill" style={{ width: `${enrollment?.progress || 0}%` }}></div>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#a0a0a0', marginTop: '0.5rem', display: 'block' }}>
            {enrollment?.progress || 0}% concluído
          </span>
          {enrollment?.progress === 100 && (
            <Button onClick={handleDownloadCertificate} style={{marginTop: '1rem', width: '100%'}}>
              <Download size={18} /> Baixar Certificado
            </Button>
          )}
        </div>
        
        <div className="modules">
          {course.modules.map((mod, index) => (
            <ModuleItem key={index}>
              <h4>Módulo {index + 1}</h4>
              <ul>
                {mod.lessons.map(lesson => {
                  const lessonCompleted = enrollment?.completedLessons?.includes(lesson.id);
                  const isActive = lesson.id === currentLesson.id;
                  
                  return (
                    <li 
                      key={lesson.id} 
                      className={isActive ? 'active' : ''}
                      onClick={() => handleLessonChange(lesson.id)}
                    >
                      {lessonCompleted ? <CheckCircle size={16} color="#81c784" /> : <Circle size={16} />}
                      <span style={{ fontSize: '0.875rem' }}>{lesson.title}</span>
                    </li>
                  );
                })}
              </ul>
            </ModuleItem>
          ))}
        </div>
      </Sidebar>
    </PlayerContainer>
  );
};
