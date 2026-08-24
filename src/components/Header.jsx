import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { Search, Bell, Flame, Zap, Settings, Award, Gift, LogOut, Rocket, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useThemeToggle } from '../context/ThemeContext';
import { useNavigate, Link } from 'react-router-dom';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 10;
`;

const SearchContainer = styled.form`
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.cardBackground};
  padding: 0.6rem 1rem;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  width: 320px;
  gap: 0.5rem;
  border: 1px solid transparent;
  transition: border 0.2s;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  input {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.text};
    width: 100%;
    
    &:focus {
      outline: none;
    }
    
    &::placeholder {
      color: ${({ theme }) => theme.colors.textSecondary}80;
    }
  }
`;

const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const StatsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  
  .stat {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 600;
    font-size: 0.875rem;
    background-color: ${({ theme }) => theme.colors.cardBackground};
    padding: 0.5rem 1rem;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    border: 1px solid ${({ theme }) => theme.colors.border};

    svg {
      color: ${({ theme }) => theme.colors.accent};
    }
    
    &.streak svg {
      color: #FF872C;
    }
  }
`;

const IconButton = styled.button`
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: color 0.2s;
  position: relative;
  
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  .badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background-color: ${({ theme }) => theme.colors.accent};
    color: white;
    font-size: 0.6rem;
    font-weight: bold;
    padding: 0.1rem 0.3rem;
    border-radius: 10px;
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 60px;
  right: 0;
  width: 320px;
  background-color: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 50;
`;

const UserMenuDropdown = styled(DropdownMenu)`
  width: 300px;
  right: 2rem;
  top: 70px;
`;

const UserMenuHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  .user-info {
    display: flex;
    align-items: center;
    gap: 1rem;
    
    .avatar-big {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background-color: ${({ theme }) => theme.colors.accent};
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: ${({ theme }) => theme.colors.background === '#121214' ? 'white' : 'black'};
      font-size: 1.25rem;
    }

    .details {
      display: flex;
      flex-direction: column;
      span.name { font-weight: 700; color: ${({ theme }) => theme.colors.text}; }
      span.handle { font-size: 0.75rem; color: ${({ theme }) => theme.colors.textSecondary}; }
    }
  }

  a {
    font-size: 0.75rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    text-transform: uppercase;
    &:hover { color: ${({ theme }) => theme.colors.primary}; }
  }
`;

const MenuItemList = styled.div`
  display: flex;
  flex-direction: column;
`;

const MenuItem = styled.button`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.5rem;
  text-align: left;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}80;
  transition: background-color 0.2s;
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }

  &:last-child {
    border-bottom: none;
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.danger};
    svg { color: ${({ theme }) => theme.colors.danger}; }
  }

  svg {
    color: ${({ theme }) => theme.colors.accent};
    margin-top: 0.25rem;
  }

  div {
    display: flex;
    flex-direction: column;
    span.title { font-weight: 600; font-size: 0.875rem; color: inherit; }
    span.desc { font-size: 0.75rem; color: ${({ theme }) => theme.colors.textSecondary}; }
  }
`;

const NotifHeader = styled.div`
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  h3 { font-size: 1rem; }
  
  .actions {
    display: flex;
    align-items: center;
    gap: 1rem;
    button {
      font-size: 0.75rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      &:hover { color: ${({ theme }) => theme.colors.text}; }
    }
  }
`;

const NotifTabs = styled.div`
  display: flex;
  padding: 0 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  
  button {
    padding: 0.75rem 0;
    margin-right: 1.5rem;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    border-bottom: 2px solid transparent;

    &.active {
      color: ${({ theme }) => theme.colors.text};
      border-bottom-color: ${({ theme }) => theme.colors.accent};
      font-weight: 600;
    }
  }
`;

const NotifBanner = styled.div`
  background-color: ${({ theme }) => theme.colors.accent}20;
  padding: 1rem 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;

  svg { color: ${({ theme }) => theme.colors.accent}; }
  
  p {
    font-size: 0.875rem;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.text};
    a {
      display: block;
      color: ${({ theme }) => theme.colors.accent};
      font-weight: 600;
      margin-top: 0.5rem;
      text-decoration: underline;
    }
  }
`;

const NotifItem = styled.div`
  padding: 1rem 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;

  &:hover { background-color: ${({ theme }) => theme.colors.background}; }

  .icon-wrap {
    color: ${({ theme }) => theme.colors.primary};
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    
    .meta {
      font-size: 0.7rem;
      color: ${({ theme }) => theme.colors.accent};
      font-weight: 700;
      span { color: ${({ theme }) => theme.colors.textSecondary}; font-weight: 400; }
    }
    
    .text {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-left: 1.5rem;
  border-left: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;

  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.accent};
    border: 2px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.background === '#121214' ? 'white' : 'black'};
    overflow: hidden;
    transition: border 0.2s;
  }
  
  &:hover .avatar {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Header = () => {
  const { user, logout } = useAuth();
  const { toggleTheme, themeMode } = useThemeToggle();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const [isNotifMenuOpen, setNotifMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/cursos?q=${encodeURIComponent(search)}`);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) {
        setNotifMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <HeaderContainer>
      <SearchContainer onSubmit={handleSearch}>
        <Search size={18} color="#A8A8B3" />
        <input 
          type="text" 
          placeholder="Buscar na plataforma..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchContainer>
      
      <ActionsContainer>
        {user && (
          <StatsGroup>
            <div className="stat streak" title="Ofensiva (Dias seguidos)">
              <Flame size={18} fill="#FF872C" />
              {user.streak || 0}
            </div>
            <div className="stat" title="Experiência Total">
              <Zap size={18} fill="#8257E5" />
              {user.xp || 0}
            </div>
          </StatsGroup>
        )}

        <IconButton onClick={toggleTheme} title="Alternar tema">
          {themeMode === 'light' ? <Moon size={24} /> : <Sun size={24} />}
        </IconButton>

        <div style={{position: 'relative'}} ref={notifMenuRef}>
          <IconButton onClick={() => setNotifMenuOpen(!isNotifMenuOpen)}>
            <Bell size={24} />
            <span className="badge">9+</span>
          </IconButton>

          {isNotifMenuOpen && (
            <DropdownMenu style={{ right: '-10px', top: '40px' }}>
              <NotifHeader>
                <h3>Notificações</h3>
                <div className="actions">
                  <button>✓ Marcar todas como lidas</button>
                  <button onClick={() => { navigate('/perfil', { state: { tab: 'conta' } }); setNotifMenuOpen(false); }}><Settings size={16} /></button>
                </div>
              </NotifHeader>
              <NotifTabs>
                <button className="active">Não lidas</button>
                <button>Lidas</button>
              </NotifTabs>
              <NotifBanner>
                <Rocket size={24} />
                <p>Não perca as atualizações! Fique por dentro das novidades com as notificações no seu dispositivo.<a href="#">Ativar agora</a></p>
              </NotifBanner>
              <div style={{maxHeight: '300px', overflowY: 'auto'}}>
                <NotifItem>
                  <div className="icon-wrap"><Rocket size={20} /></div>
                  <div className="content">
                    <div className="meta">NOVIDADES <span>• Há 3 dias</span></div>
                    <div className="text">Novos conteúdos grátis por tempo limitado 🚀</div>
                  </div>
                </NotifItem>
                <NotifItem>
                  <div className="icon-wrap"><Rocket size={20} /></div>
                  <div className="content">
                    <div className="meta">NOVIDADES <span>• Há 10 dias</span></div>
                    <div className="text">Novos conteúdos grátis por tempo limitado 🚀</div>
                  </div>
                </NotifItem>
              </div>
              <div style={{padding: '1rem', textAlign: 'center', backgroundColor: '#202024'}}>
                <button style={{color: '#E1E1E6', fontSize: '0.875rem', fontWeight: 600}}>Ver todas</button>
              </div>
            </DropdownMenu>
          )}
        </div>
        
        {user && (
          <div style={{position: 'relative'}} ref={userMenuRef}>
            <UserProfile onClick={() => setUserMenuOpen(!isUserMenuOpen)}>
              <div className="avatar">
                {user.avatar ? <img src={user.avatar} alt="Avatar" style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : user.name.substring(0, 2).toUpperCase()}
              </div>
            </UserProfile>

            {isUserMenuOpen && (
              <UserMenuDropdown>
                <UserMenuHeader>
                  <div className="user-info">
                    <div className="avatar-big">
                      {user.avatar ? <img src={user.avatar} alt="Avatar" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%'}} /> : user.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="details">
                      <span className="name">{user.name}</span>
                      <span className="handle">@{user.name.split(' ')[0].toLowerCase()}</span>
                    </div>
                  </div>
                  <Link to="/perfil" onClick={() => setUserMenuOpen(false)}>Ver Perfil</Link>
                </UserMenuHeader>
                <MenuItemList>
                  <MenuItem onClick={() => {navigate('/perfil'); setUserMenuOpen(false);}}>
                    <Settings size={20} />
                    <div>
                      <span className="title">Minha conta</span>
                      <span className="desc">Gerencie dados e preferências</span>
                    </div>
                  </MenuItem>
                  <MenuItem onClick={() => {navigate('/perfil', { state: { tab: 'certificados' } }); setUserMenuOpen(false);}}>
                    <Award size={20} />
                    <div>
                      <span className="title">Certificados</span>
                      <span className="desc">Veja todos os seus certificados</span>
                    </div>
                  </MenuItem>
                  <MenuItem onClick={() => {navigate('/indique'); setUserMenuOpen(false);}}>
                    <Gift size={20} />
                    <div>
                      <span className="title">Indique e ganhe</span>
                      <span className="desc">Ganhe benefícios por indicação</span>
                    </div>
                  </MenuItem>
                  <MenuItem onClick={logout}>
                    <LogOut size={20} />
                    <div>
                      <span className="title">Sair da conta</span>
                    </div>
                  </MenuItem>
                </MenuItemList>
              </UserMenuDropdown>
            )}
          </div>
        )}
      </ActionsContainer>
    </HeaderContainer>
  );
};
