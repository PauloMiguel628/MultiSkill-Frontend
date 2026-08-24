import React, { useState } from 'react';
import styled from 'styled-components';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  User, 
  Settings, 
  LogOut, 
  Compass, 
  Code, 
  MessageSquare,
  Gift,
  Star,
  Menu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarContainer = styled(motion.aside)`
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 20;
  overflow-y: auto;
  overflow-x: hidden;
  padding-bottom: 2rem;

  /* Custom scrollbar for sidebar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 4px;
  }
`;

const SidebarHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 1rem;
  margin-bottom: 1rem;
`;

const ToggleButton = styled.button`
  background-color: ${({ theme }) => theme.colors.tertiary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    border-color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  overflow: hidden;
  white-space: nowrap;
  
  h1 {
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.text};
    letter-spacing: -0.02em;
    span {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
  padding: 0 1rem;
`;

const NavSectionLabel = styled.div`
  font-size: 0.65rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  margin: ${props => props.isCollapsed ? '0' : '1.5rem 0 0.5rem 1rem'};
  letter-spacing: 0.05em;
  white-space: nowrap;
  opacity: ${props => props.isCollapsed ? 0 : 1};
  transition: opacity 0.2s, margin 0.2s;
  height: ${props => props.isCollapsed ? '0px' : 'auto'};
  overflow: hidden;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  justify-content: ${props => props.isCollapsed ? 'center' : 'flex-start'};
  gap: ${props => props.isCollapsed ? '0' : '0.6rem'};
  padding: 0.75rem ${props => props.isCollapsed ? '0.7rem' : '0.75rem'};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
  }

  &.active {
    background-color: ${({ theme }) => theme.colors.border}40;
    color: ${({ theme }) => theme.colors.primary};
    border-left: 3px solid ${({ theme }) => theme.colors.primary};
  }

  .label {
    opacity: ${props => props.isCollapsed ? 0 : 1};
    width: ${props => props.isCollapsed ? '0px' : 'auto'};
    transition: opacity 0.2s;
  }
`;

const PromoCard = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.accent} 0%, #4a2d8b 100%);
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin: 2rem 1rem 0 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: ${({ theme }) => theme.shadows.md};
  flex-shrink: 0;
  
  .header-bg {
    padding: 1rem;
    font-weight: 700;
    font-size: 0.875rem;
    color: white;
  }
  
  .body {
    background-color: ${({ theme }) => theme.colors.tertiary};
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    
    p {
      font-size: 0.75rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      line-height: 1.4;
    }
    
    button {
      background-color: ${({ theme }) => theme.colors.background};
      color: ${({ theme }) => theme.colors.text};
      border: 1px solid ${({ theme }) => theme.colors.border};
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background-color: ${({ theme }) => theme.colors.accent}20;
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }
`;

const PromoIconOnly = styled.div`
  margin: 1rem auto 0 auto;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background-color: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  flex-shrink: 0;
  
  &:hover {
    opacity: 0.8;
  }
`;

export const Sidebar = () => {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <SidebarContainer
      initial={{ width: 280 }}
      animate={{ width: isCollapsed ? 72 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <SidebarHeader>
        <ToggleButton onClick={() => setIsCollapsed(!isCollapsed)}>
          <Menu size={20} />
        </ToggleButton>
        {!isCollapsed && (
          <LogoContainer to="/dashboard">
            <h1>Multi<span>Skill</span></h1>
          </LogoContainer>
        )}
      </SidebarHeader>
      
      <NavList>
        <StyledNavLink to="/dashboard" isCollapsed={isCollapsed}>
          <LayoutDashboard size={20} />
          <span className="label">Home</span>
        </StyledNavLink>

        <NavSectionLabel isCollapsed={isCollapsed}>Progresso</NavSectionLabel>
        <StyledNavLink to="/trilhas" isCollapsed={isCollapsed}>
          <Compass size={20} />
          <span className="label">Minha Jornada</span>
        </StyledNavLink>

        <NavSectionLabel isCollapsed={isCollapsed}>Aprendizado</NavSectionLabel>
        <StyledNavLink to="/cursos" isCollapsed={isCollapsed}>
          <BookOpen size={20} />
          <span className="label">Catálogo</span>
        </StyledNavLink>
        <StyledNavLink to="/desafios" isCollapsed={isCollapsed}>
          <Code size={20} />
          <span className="label">Projetos & Desafios</span>
        </StyledNavLink>
        <StyledNavLink to="/comunidade" isCollapsed={isCollapsed}>
          <MessageSquare size={20} />
          <span className="label">Fórum & Eventos</span>
        </StyledNavLink>

        <NavSectionLabel isCollapsed={isCollapsed}>Ajustes</NavSectionLabel>
        <StyledNavLink to="/perfil" isCollapsed={isCollapsed}>
          <User size={20} />
          <span className="label">Perfil</span>
        </StyledNavLink>
        <StyledNavLink to="/planos" isCollapsed={isCollapsed}>
          <Star size={20} />
          <span className="label">Planos</span>
        </StyledNavLink>
        {user?.role === 'admin' && (
          <StyledNavLink to="/admin" isCollapsed={isCollapsed}>
            <Settings size={20} />
            <span className="label">Admin</span>
          </StyledNavLink>
        )}
      </NavList>

      {isCollapsed ? (
        <Link to="/indique" style={{ textDecoration: 'none' }}>
          <PromoIconOnly title="Indique e ganhe" as="div" style={{ cursor: 'pointer' }}>
            <Gift size={20} />
          </PromoIconOnly>
        </Link>
      ) : (
        <Link to="/indique" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', marginTop: '2rem' }}>
          <PromoCard style={{ margin: '0 1rem', cursor: 'pointer' }}>
            <div className="header-bg">
              Indique e ganhe
            </div>
            <div className="body">
              <p>Convide amigos, ganhe pontos e troque por prêmios e benefícios!</p>
              <button>
                <Gift size={16} />
                Indicação
              </button>
            </div>
          </PromoCard>
        </Link>
      )}

    </SidebarContainer>
  );
};
