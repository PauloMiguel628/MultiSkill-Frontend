import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { db } from '../db/db';
import { useLocation } from 'react-router-dom';
import { generateCertificate } from '../utils/generateCertificate';
import { Download } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Mail, Shield, User, Zap, Flame, Award, Star, Compass, Code, Trophy, AlertTriangle } from 'lucide-react';

const ALL_BADGES = [
  { level: 2, name: 'Primeiros Passos', icon: <Star size={20} />, color: '#F6E05E' },
  { level: 3, name: 'Explorador', icon: <Compass size={20} />, color: '#04D361' },
  { level: 4, name: 'Codificador', icon: <Code size={20} />, color: '#8257E5' },
  { level: 5, name: 'Veterano', icon: <Shield size={20} />, color: '#FF872C' },
  { level: 10, name: 'Mestre', icon: <Trophy size={20} />, color: '#E1E1E6' }
];

const BadgesSection = styled.div`
  padding: 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border}40;
  
  h3 {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 1rem;
    text-align: center;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  
  .badges-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
  }
`;

const Badge = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.tertiary};
  border: 2px solid ${props => props.color || '#323238'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.color || '#323238'};
  position: relative;
  cursor: pointer;
  
  &:hover::after {
    content: '${props => props.title}';
    position: absolute;
    bottom: -30px;
    background: ${({ theme }) => theme.colors.cardBackground};
    color: ${({ theme }) => theme.colors.text};
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    white-space: nowrap;
    z-index: 10;
    box-shadow: 0 2px 10px rgba(0,0,0,0.5);
    border: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const CancelModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const CancelModal = styled(motion.div)`
  background: ${({ theme }) => theme.colors.cardBackground};
  padding: 3rem;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  max-width: 400px;
  width: 90%;
  text-align: center;
  border: 1px solid #E0204140;
  box-shadow: 0 0 50px rgba(224, 32, 65, 0.1);
  
  .icon-wrapper {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: #E0204120;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    
    svg {
      color: #E02041;
    }
  }
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
    line-height: 1.5;
  }
  
  .actions {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    button {
      width: 100%;
      padding: 1rem;
      border: none;
      border-radius: ${({ theme }) => theme.borderRadius.md};
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-cancelar {
      background: #E02041;
      color: white;

      &:hover {
        background: #C91A39;
      }
    }

    .btn-manter {
      background: ${({ theme }) => theme.colors.tertiary};
      color: ${({ theme }) => theme.colors.text};

      &:hover {
        background: ${({ theme }) => theme.colors.border};
      }
    }
  }
`;

const ProfileLayout = styled(motion.div)`
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const PlanSection = styled.div`
  padding: 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border}40;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  h3 {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  
  .plan-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 6px;
    padding: 1rem;
    
    strong {
      color: ${({ theme }) => theme.colors.text};
      font-size: 0.875rem;
    }
  }

  .cancel-btn {
    background: transparent;
    color: #E02041;
    border: 1px solid #E0204140;
    padding: 0.75rem;
    border-radius: 4px;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
    
    &:hover {
      background: #E0204110;
    }
  }
`;

const SidebarCard = styled(Card)`
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const Banner = styled.div`
  height: 120px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
  position: relative;
`;

const AvatarContainer = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid ${({ theme }) => theme.colors.cardBackground};
  background-color: ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.text};
  margin: -60px auto 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 2;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .upload-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.6);
    height: 40%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover .upload-overlay {
    opacity: 1;
  }

  input[type="file"] {
    display: none;
  }
`;

const UserBasicInfo = styled.div`
  text-align: center;
  padding: 1.5rem 1rem;
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 0.25rem;
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
  }

  .progress {
    margin: 1.5rem 0;
    text-align: left;
    
    .header {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      margin-bottom: 0.5rem;
      font-weight: 600;
      
      span:last-child {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
    
    .bar-bg {
      width: 100%;
      height: 8px;
      background-color: ${({ theme }) => theme.colors.tertiary};
      border-radius: 4px;
      overflow: hidden;
    }
    
    .bar-fill {
      height: 100%;
      background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
      border-radius: 4px;
      transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
    }
  }

  .stats {
    display: flex;
    justify-content: space-around;
    padding-top: 1.5rem;
    border-top: 1px solid ${({ theme }) => theme.colors.border}40;

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;

      svg { color: ${({ theme }) => theme.colors.accent}; }
      &.streak svg { color: #FF872C; }
      &.level svg { color: ${({ theme }) => theme.colors.primary}; }

      span.val { font-weight: 700; font-size: 1.125rem; }
      span.lbl { font-size: 0.75rem; color: ${({ theme }) => theme.colors.textSecondary}; }
    }
  }
`;

const ContentCard = styled(Card)`
  padding: 2.5rem;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 2rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 2rem;

  button {
    padding: 0.75rem 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 600;
    position: relative;
    
    &.active {
      color: ${({ theme }) => theme.colors.primary};
      &::after {
        content: '';
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 2px;
        background-color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  .textarea-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    
    label {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-weight: 500;
    }

    textarea {
      background-color: ${({ theme }) => theme.colors.background};
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: ${({ theme }) => theme.borderRadius.md};
      color: ${({ theme }) => theme.colors.text};
      padding: 1rem;
      min-height: 120px;
      resize: vertical;
      font-family: inherit;
      outline: none;
      
      &:focus {
        border-color: ${({ theme }) => theme.colors.primary};
      }
    }
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-top: 1rem;
  }
`;

export const Profile = () => {
  const { user } = useAuth();
  
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.tab || 'perfil');

  React.useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [completedCourses, setCompletedCourses] = useState([]);

  React.useEffect(() => {
    const loadCompletedCourses = async () => {
      if (user) {
        const enrollments = await db.enrollments.where('userId').equals(user.id).toArray();
        const completed = enrollments.filter(e => e.progress === 100 || e.completedAt);
        const coursesData = [];
        for (const enr of completed) {
          const course = await db.courses.get(enr.courseId);
          if (course) {
            coursesData.push({ course, completedAt: enr.completedAt });
          }
        }
        setCompletedCourses(coursesData);
      }
    };
    loadCompletedCourses();
  }, [user]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await db.users.update(user.id, {
        name,
        bio,
        avatar
      });
      // Em um app real, atualizaria o context
      user.name = name;
      user.bio = bio;
      user.avatar = avatar;
      setSuccessMsg('Perfil atualizado com sucesso!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelPlan = async () => {
    try {
      await db.users.update(user.id, { isPro: false });
      user.isPro = false;
      setIsCancelModalOpen(false);
      setLoading(true);
      setTimeout(() => setLoading(false), 200);
    } catch (error) {
      console.error(error);
    }
  };

  if (!user) return null;

  return (
    <ProfileLayout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <SidebarCard>
        <Banner />
        <AvatarContainer>
          {avatar ? (
            <img src={avatar} alt="Avatar" />
          ) : (
            <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>{name.charAt(0)}</span>
          )}
          <label className="upload-overlay">
            <Camera color="white" size={20} />
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          </label>
        </AvatarContainer>
        
        <UserBasicInfo>
          <h2>{name}</h2>
          <p>@{user.email.split('@')[0]}</p>
          
          <div className="progress">
            <div className="header">
              <span>Progresso Nível {user.level || 1}</span>
              <span>{(user.xp || 0) % 500} / 500 XP</span>
            </div>
            <div className="bar-bg">
              <div className="bar-fill" style={{ width: `${((user.xp || 0) % 500) / 500 * 100}%` }}></div>
            </div>
          </div>

          <div className="stats">
            <div className="stat level">
              <Award size={20} />
              <span className="val">{user.level || 1}</span>
              <span className="lbl">Nível</span>
            </div>
            <div className="stat xp">
              <Zap size={20} />
              <span className="val">{user.xp || 0}</span>
              <span className="lbl">XP</span>
            </div>
            <div className="stat streak">
              <Flame size={20} />
              <span className="val">{user.streak || 0}</span>
              <span className="lbl">Ofensiva</span>
            </div>
          </div>
        </UserBasicInfo>

        <BadgesSection>
          <h3>Insígnias Desbloqueadas</h3>
          <div className="badges-grid">
            {ALL_BADGES.filter(b => (user.level || 1) >= b.level).length > 0 ? (
              ALL_BADGES.filter(b => (user.level || 1) >= b.level).map(badge => (
                <Badge key={badge.level} color={badge.color} title={badge.name}>
                  {badge.icon}
                </Badge>
              ))
            ) : (
              <span style={{ fontSize: '0.875rem', color: '#6c6c80' }}>Nenhuma insígnia ainda</span>
            )}
          </div>
        </BadgesSection>

        <PlanSection>
          <h3>Assinatura</h3>
          <div className="plan-box">
            <strong>{user.isPro ? 'Plano MULTISKILL ONE' : 'Plano Gratuito'}</strong>
            {user.isPro && <Award size={20} color="#04D361" />}
          </div>
          {user.isPro && (
            <button className="cancel-btn" onClick={() => setIsCancelModalOpen(true)}>
              Cancelar assinatura
            </button>
          )}
        </PlanSection>

      </SidebarCard>

      <ContentCard>
        <TabsContainer>
          <button className={activeTab === 'perfil' ? 'active' : ''} onClick={() => setActiveTab('perfil')}>
            <User size={16} style={{marginRight: 6, marginBottom: -2}} /> Meu Perfil
          </button>
          <button className={activeTab === 'conta' ? 'active' : ''} onClick={() => setActiveTab('conta')}>
            <Shield size={16} style={{marginRight: 6, marginBottom: -2}} /> Segurança
          </button>
          <button className={activeTab === 'certificados' ? 'active' : ''} onClick={() => setActiveTab('certificados')}>
            <Award size={16} style={{marginRight: 6, marginBottom: -2}} /> Meus Certificados
          </button>
        </TabsContainer>

        {activeTab === 'perfil' && (
          <Form onSubmit={handleSubmit}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
              <Input 
                label="Nome Completo" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input 
                label="Nome de Usuário" 
                value={'@' + user.email.split('@')[0]}
                disabled 
                style={{ opacity: 0.5, cursor: 'not-allowed' }}
              />
            </div>
            
            <div className="textarea-group">
              <label>Biografia</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Conte um pouco sobre você e sua jornada na programação..."
              />
            </div>

            <div className="actions">
              <Button type="submit" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
              {successMsg && <span style={{ color: '#04D361', fontWeight: 600 }}>{successMsg}</span>}
            </div>
          </Form>
        )}

        {activeTab === 'conta' && (
          <Form onSubmit={(e) => e.preventDefault()}>
            <Input 
              label="E-mail" 
              value={user.email}
              disabled 
              style={{ opacity: 0.5, cursor: 'not-allowed' }}
            />
            <Input 
              label="Nova Senha" 
              type="password"
              placeholder="Digite a nova senha"
            />
            <Input 
              label="Confirmar Nova Senha" 
              type="password"
              placeholder="Confirme a nova senha"
            />
            <div className="actions">
              <Button type="submit">Atualizar Segurança</Button>
            </div>
          </Form>
        )}

        {activeTab === 'certificados' && (
          <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Meus Certificados</h2>
            {completedCourses.length === 0 ? (
              <p style={{ color: '#8D8D99' }}>Você ainda não possui certificados. Continue estudando!</p>
            ) : (
              completedCourses.map((item, index) => (
                <div key={index} style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '1.5rem', background: '#202024', borderRadius: '8px', border: '1px solid #323238' 
                }}>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{item.course.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: '#8D8D99' }}>
                      Concluído em {item.completedAt ? new Date(item.completedAt).toLocaleDateString('pt-BR') : 'Data Indisponível'}
                    </p>
                  </div>
                  <Button onClick={() => generateCertificate(user, item.course, item.completedAt)}>
                    <Download size={18} /> Baixar PDF
                  </Button>
                </div>
              ))
            )}
          </div>
        )}
      </ContentCard>

      <AnimatePresence>
        {isCancelModalOpen && (
          <CancelModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CancelModal
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              <div className="icon-wrapper">
                <AlertTriangle size={40} />
              </div>
              <h2>Cancelar Assinatura?</h2>
              <p>Você perderá acesso imediato a todas as formações, certificados e mentorias exclusivas do plano ONE.</p>
              
              <div className="actions">
                <button className="btn-cancelar" onClick={handleCancelPlan}>
                  Sim, quero cancelar
                </button>
                <button className="btn-manter" onClick={() => setIsCancelModalOpen(false)}>
                  Não, manter minha assinatura
                </button>
              </div>
            </CancelModal>
          </CancelModalOverlay>
        )}
      </AnimatePresence>
    </ProfileLayout>
  );
};
