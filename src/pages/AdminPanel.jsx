import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { db } from '../db/db';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Plus, Trash2, Edit, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AdminContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  h1 {
    font-size: 2rem;
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
  margin-bottom: 1rem;
`;

const Tab = styled.button`
  background: none;
  border: none;
  color: ${({ theme, active }) => active ? theme.colors.primary : theme.colors.textSecondary};
  padding: 1rem 0.5rem;
  font-size: 1rem;
  font-weight: ${({ active }) => active ? 'bold' : 'normal'};
  border-bottom: 2px solid ${({ theme, active }) => active ? theme.colors.primary : 'transparent'};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const DataTable = styled(Card)`
  overflow-x: auto;
  
  table {
    width: 100%;
    border-collapse: collapse;
    
    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
    }
    
    th {
      color: ${({ theme }) => theme.colors.textSecondary};
      font-weight: 500;
      background-color: ${({ theme }) => theme.colors.tertiary};
    }
    
    tr:last-child td {
      border-bottom: none;
    }
  }
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.tertiary};
  }
  
  &.danger:hover {
    color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.danger}20;
  }
`;

const ModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalContent = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  padding: 2.5rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  border: 1px solid ${({ theme }) => theme.colors.border}40;
  position: relative;
  text-align: center;

  .close-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.textSecondary};
    cursor: pointer;
    padding: 0.5rem;
    
    &:hover { color: ${({ theme }) => theme.colors.text}; }
  }

  .icon-container {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.danger}20;
    color: ${({ theme }) => theme.colors.danger};
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    
    svg { width: 32px; height: 32px; }
  }

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
    line-height: 1.6;
  }

  .actions {
    display: flex;
    gap: 1rem;
    
    button { flex: 1; }
  }
`;

export const AdminPanel = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('courses');

  // Shared States
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(''); // 'course', 'path', 'challenge'

  // Data States
  const [courses, setCourses] = useState([]);
  const [paths, setPaths] = useState([]);
  const [challenges, setChallenges] = useState([]);

  // Form States
  const [courseForm, setCourseForm] = useState({ title: '', description: '', category: '', level: 'beginner', instructor: '', isProOnly: false });
  const [pathForm, setPathForm] = useState({ title: '', description: '', color: '#04D361' });
  const [challengeForm, setChallengeForm] = useState({ title: '', description: '', level: 'beginner', xpReward: 100, pathId: '', requirements: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setCourses(await db.courses.toArray());
    setPaths(await db.paths.toArray());
    setChallenges(await db.challenges.toArray());
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setCourseForm({ title: '', description: '', category: '', level: 'beginner', instructor: '', isProOnly: false });
    setPathForm({ title: '', description: '', color: '#04D361' });
    setChallengeForm({ title: '', description: '', level: 'beginner', xpReward: 100, pathId: '', requirements: '' });
  };

  // ---------------- COURSES ----------------
  const handleEditCourse = (course) => {
    setCourseForm(course);
    setEditingId(course.id);
    setShowForm(true);
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    if (editingId) {
      await db.courses.update(editingId, courseForm);
    } else {
      await db.courses.add({
        ...courseForm, coverImage: '', duration: 120, prerequisites: '',
        modules: [{ moduleTitle: 'Módulo Único', lessons: [{ id: Date.now(), title: 'Aula 1', videoUrl: '', duration: 10 }] }],
        createdAt: new Date().toISOString()
      });
    }
    handleCancelForm();
    loadData();
  };

  // ---------------- PATHS ----------------
  const handleEditPath = (path) => {
    setPathForm(path);
    setEditingId(path.id);
    setShowForm(true);
  };

  const handleSavePath = async (e) => {
    e.preventDefault();
    if (editingId) {
      await db.paths.update(editingId, pathForm);
    } else {
      await db.paths.add(pathForm);
    }
    handleCancelForm();
    loadData();
  };

  // ---------------- CHALLENGES ----------------
  const handleEditChallenge = (challenge) => {
    setChallengeForm({
      ...challenge,
      requirements: Array.isArray(challenge.requirements) ? challenge.requirements.join(', ') : challenge.requirements
    });
    setEditingId(challenge.id);
    setShowForm(true);
  };

  const handleSaveChallenge = async (e) => {
    e.preventDefault();
    
    // Parse requirements
    const parsedRequirements = challengeForm.requirements
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const payload = {
      ...challengeForm,
      xpReward: Number(challengeForm.xpReward),
      pathId: challengeForm.pathId ? Number(challengeForm.pathId) : undefined,
      requirements: parsedRequirements
    };

    if (editingId) {
      await db.challenges.update(editingId, payload);
    } else {
      await db.challenges.add(payload);
    }
    handleCancelForm();
    loadData();
  };

  // ---------------- DELETE ----------------
  const confirmDelete = (item, type) => {
    setItemToDelete(item);
    setDeleteType(type);
    setDeleteModalVisible(true);
  };

  const executeDelete = async () => {
    if (deleteType === 'course') await db.courses.delete(itemToDelete.id);
    else if (deleteType === 'path') await db.paths.delete(itemToDelete.id);
    else if (deleteType === 'challenge') await db.challenges.delete(itemToDelete.id);
    
    setDeleteModalVisible(false);
    setItemToDelete(null);
    loadData();
  };

  if (user?.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const tabLabels = { courses: 'Cursos', paths: 'Trilhas da Jornada', challenges: 'Projetos e Desafios' };

  return (
    <>
      <AdminContainer initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Header>
          <div>
            <h1>Painel Administrativo</h1>
            <p style={{ color: '#a0a0a0' }}>Gerencie os conteúdos da plataforma.</p>
          </div>
          <Button onClick={showForm ? handleCancelForm : () => setShowForm(true)}>
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? 'Cancelar' : `Novo(a) ${tabLabels[activeTab]}`}
          </Button>
        </Header>

        <TabsContainer>
          <Tab active={activeTab === 'courses'} onClick={() => { setActiveTab('courses'); handleCancelForm(); }}>Cursos</Tab>
          <Tab active={activeTab === 'paths'} onClick={() => { setActiveTab('paths'); handleCancelForm(); }}>Trilhas da Jornada</Tab>
          <Tab active={activeTab === 'challenges'} onClick={() => { setActiveTab('challenges'); handleCancelForm(); }}>Projetos e Desafios</Tab>
        </TabsContainer>

        {showForm && activeTab === 'courses' && (
          <Card style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Editar Curso' : 'Adicionar Novo Curso'}</h2>
            <form onSubmit={handleSaveCourse} style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr 1fr' }}>
              <Input label="Título" value={courseForm.title} onChange={e => setCourseForm({ ...courseForm, title: e.target.value })} required />
              <Input label="Categoria" value={courseForm.category} onChange={e => setCourseForm({ ...courseForm, category: e.target.value })} required />
              <Input label="Instrutor" value={courseForm.instructor} onChange={e => setCourseForm({ ...courseForm, instructor: e.target.value })} required />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Nível</label>
                <select value={courseForm.level} onChange={e => setCourseForm({ ...courseForm, level: e.target.value })} style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none' }}>
                  <option value="beginner">Iniciante</option>
                  <option value="intermediate">Intermediário</option>
                  <option value="advanced">Avançado</option>
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', gridColumn: '1 / -1' }}>
                <input type="checkbox" id="isProOnly" checked={courseForm.isProOnly} onChange={e => setCourseForm({ ...courseForm, isProOnly: e.target.checked })} style={{ width: '1.25rem', height: '1.25rem', accentColor: '#8257E5', cursor: 'pointer' }} />
                <label htmlFor="isProOnly" style={{ cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}>Exclusivo MultiSkill ONE (Pro)</label>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <Input label="Descrição Curta" value={courseForm.description} onChange={e => setCourseForm({ ...courseForm, description: e.target.value })} required />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit">{editingId ? 'Atualizar' : 'Salvar'}</Button>
              </div>
            </form>
          </Card>
        )}

        {showForm && activeTab === 'paths' && (
          <Card style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Editar Trilha' : 'Adicionar Nova Trilha'}</h2>
            <form onSubmit={handleSavePath} style={{ display: 'grid', gap: '1.5rem' }}>
              <Input label="Título" value={pathForm.title} onChange={e => setPathForm({ ...pathForm, title: e.target.value })} required />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Cor de Destaque</label>
                <input type="color" value={pathForm.color} onChange={e => setPathForm({ ...pathForm, color: e.target.value })} style={{ width: '100%', height: '40px', border: '1px solid #323238', borderRadius: '4px', background: 'none', cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Descrição</label>
                <textarea 
                  value={pathForm.description} 
                  onChange={e => setPathForm({ ...pathForm, description: e.target.value })} 
                  required 
                  rows={4}
                  style={{ padding: '1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none', resize: 'vertical' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit">{editingId ? 'Atualizar' : 'Salvar'}</Button>
              </div>
            </form>
          </Card>
        )}

        {showForm && activeTab === 'challenges' && (
          <Card style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Editar Desafio' : 'Adicionar Novo Desafio'}</h2>
            <form onSubmit={handleSaveChallenge} style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr 1fr' }}>
              <Input label="Título" value={challengeForm.title} onChange={e => setChallengeForm({ ...challengeForm, title: e.target.value })} required />
              <Input label="Recompensa de XP" type="number" value={challengeForm.xpReward} onChange={e => setChallengeForm({ ...challengeForm, xpReward: e.target.value })} required />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Nível</label>
                <select value={challengeForm.level} onChange={e => setChallengeForm({ ...challengeForm, level: e.target.value })} style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none' }}>
                  <option value="beginner">Iniciante</option>
                  <option value="intermediate">Intermediário</option>
                  <option value="advanced">Avançado</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Trilha Associada (Opcional)</label>
                <select value={challengeForm.pathId || ''} onChange={e => setChallengeForm({ ...challengeForm, pathId: e.target.value })} style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none' }}>
                  <option value="">Nenhuma</option>
                  {paths.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Descrição</label>
                <textarea 
                  value={challengeForm.description} 
                  onChange={e => setChallengeForm({ ...challengeForm, description: e.target.value })} 
                  required 
                  rows={4}
                  style={{ padding: '1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none', resize: 'vertical' }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: '#a0a0a0', fontWeight: 500 }}>Requisitos (separados por vírgula)</label>
                <textarea 
                  value={challengeForm.requirements} 
                  onChange={e => setChallengeForm({ ...challengeForm, requirements: e.target.value })} 
                  required 
                  rows={3}
                  placeholder="Ex: Layout responsivo, Consumir API, Testes unitários"
                  style={{ padding: '1rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid #323238', color: 'inherit', outline: 'none', resize: 'vertical' }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="submit">{editingId ? 'Atualizar' : 'Salvar'}</Button>
              </div>
            </form>
          </Card>
        )}

        {!showForm && activeTab === 'courses' && (
          <DataTable>
            <table>
              <thead>
                <tr><th>ID</th><th>Título</th><th>Categoria</th><th>Nível</th><th>Instrutor</th><th style={{ textAlign: 'right' }}>Ações</th></tr>
              </thead>
              <tbody>
                {courses.map(course => (
                  <tr key={course.id}>
                    <td>#{course.id}</td>
                    <td>
                      {course.title}
                      {course.isProOnly && <span style={{ marginLeft: '0.5rem', background: '#8257E520', color: '#8257E5', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>PRO</span>}
                    </td>
                    <td>{course.category}</td>
                    <td>{course.level === 'beginner' ? 'Iniciante' : course.level === 'intermediate' ? 'Intermediário' : 'Avançado'}</td>
                    <td>{course.instructor}</td>
                    <td style={{ textAlign: 'right' }}>
                      <ActionButton onClick={() => handleEditCourse(course)}><Edit size={18} /></ActionButton>
                      <ActionButton className="danger" onClick={() => confirmDelete(course, 'course')}><Trash2 size={18} /></ActionButton>
                    </td>
                  </tr>
                ))}
                {courses.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#a0a0a0' }}>Nenhum curso cadastrado.</td></tr>
                )}
              </tbody>
            </table>
          </DataTable>
        )}

        {!showForm && activeTab === 'paths' && (
          <DataTable>
            <table>
              <thead>
                <tr><th>ID</th><th>Título</th><th>Cor</th><th>Descrição</th><th style={{ textAlign: 'right' }}>Ações</th></tr>
              </thead>
              <tbody>
                {paths.map(path => (
                  <tr key={path.id}>
                    <td>#{path.id}</td>
                    <td>{path.title}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: path.color }}></div>
                        {path.color}
                      </div>
                    </td>
                    <td>{path.description.substring(0, 50)}...</td>
                    <td style={{ textAlign: 'right' }}>
                      <ActionButton onClick={() => handleEditPath(path)}><Edit size={18} /></ActionButton>
                      <ActionButton className="danger" onClick={() => confirmDelete(path, 'path')}><Trash2 size={18} /></ActionButton>
                    </td>
                  </tr>
                ))}
                {paths.length === 0 && (
                  <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#a0a0a0' }}>Nenhuma trilha cadastrada.</td></tr>
                )}
              </tbody>
            </table>
          </DataTable>
        )}

        {!showForm && activeTab === 'challenges' && (
          <DataTable>
            <table>
              <thead>
                <tr><th>ID</th><th>Título</th><th>Nível</th><th>XP</th><th>Trilha</th><th style={{ textAlign: 'right' }}>Ações</th></tr>
              </thead>
              <tbody>
                {challenges.map(challenge => (
                  <tr key={challenge.id}>
                    <td>#{challenge.id}</td>
                    <td>{challenge.title}</td>
                    <td>{challenge.level === 'beginner' ? 'Iniciante' : challenge.level === 'intermediate' ? 'Intermediário' : 'Avançado'}</td>
                    <td>{challenge.xpReward} XP</td>
                    <td>{challenge.pathId ? paths.find(p => p.id === challenge.pathId)?.title : '-'}</td>
                    <td style={{ textAlign: 'right' }}>
                      <ActionButton onClick={() => handleEditChallenge(challenge)}><Edit size={18} /></ActionButton>
                      <ActionButton className="danger" onClick={() => confirmDelete(challenge, 'challenge')}><Trash2 size={18} /></ActionButton>
                    </td>
                  </tr>
                ))}
                {challenges.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#a0a0a0' }}>Nenhum desafio cadastrado.</td></tr>
                )}
              </tbody>
            </table>
          </DataTable>
        )}

      </AdminContainer>

      <AnimatePresence>
        {deleteModalVisible && (
          <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeleteModalVisible(false)}>
            <ModalContent initial={{ scale: 0.8, y: 50, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.8, y: 50, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setDeleteModalVisible(false)}><X size={24} /></button>
              <div className="icon-container"><AlertTriangle fill="currentColor" color="#121214" /></div>
              <h2>Atenção!</h2>
              <p>Tem certeza que deseja excluir <strong>{itemToDelete?.title}</strong>? Esta ação não poderá ser desfeita.</p>
              
              <div className="actions">
                <Button variant="outline" type="button" onClick={() => setDeleteModalVisible(false)}>Cancelar</Button>
                <Button variant="danger" type="button" onClick={executeDelete}>Sim, excluir</Button>
              </div>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </>
  );
};
