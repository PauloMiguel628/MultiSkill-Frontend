import React, { createContext, useState, useEffect, useContext } from 'react';
import { db } from '../db/db';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy } from 'lucide-react';
import styled from 'styled-components';

const AuthContext = createContext({});

const ToastContainer = styled(motion.div)`
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: #1e1e1e;
  border: 1px solid #04D361;
  border-radius: 50px;
  padding: 0.75rem 1.5rem 0.75rem 0.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 10px 30px rgba(4, 211, 97, 0.3);
  z-index: 9999;
  color: #fff;
`;

const IconCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #04D361;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #121214;
`;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [levelUpData, setLevelUpData] = useState(null);

  useEffect(() => {
    // Check local storage for active session
    const storedUserId = localStorage.getItem('@MultiSkill:userId');
    if (storedUserId) {
      db.users.get(parseInt(storedUserId)).then(userData => {
        if (userData) {
          setUser(userData);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const foundUser = await db.users.where('email').equals(email).first();
    
    if (!foundUser) {
      throw new Error('Usuário não encontrado');
    }
    
    if (foundUser.password !== password) {
      throw new Error('Senha incorreta');
    }

    setUser(foundUser);
    localStorage.setItem('@MultiSkill:userId', foundUser.id.toString());
  };

  const register = async (name, email, password) => {
    const existing = await db.users.where('email').equals(email).first();
    if (existing) {
      throw new Error('E-mail já cadastrado');
    }

    const newUser = {
      name,
      email,
      password,
      role: 'student',
      avatar: '',
      bio: '',
      skills: [],
      xp: 0,
      level: 1,
      streak: 1,
      lastLogin: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    const id = await db.users.add(newUser);
    // newUser.id = id;
    // user auto-login removido conforme solicitado
    
    // setUser(newUser);
    // localStorage.setItem('@MultiSkill:userId', id.toString());
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('@MultiSkill:userId');
  };

  const addXP = async (amount) => {
    if (!user) return;
    
    let newXp = (user.xp || 0) + amount;
    let newLevel = Math.floor(newXp / 500) + 1; // Basic logic: 500 XP per level

    if (newLevel > (user.level || 1)) {
      setLevelUpData(newLevel);
      setTimeout(() => setLevelUpData(null), 4000); // Hide after 4 seconds
    }

    const updatedUser = { ...user, xp: newXp, level: newLevel };
    
    await db.users.update(user.id, { xp: newXp, level: newLevel });
    setUser(updatedUser);
  };

  const upgradeUser = async () => {
    if (user) {
      const updatedUser = { ...user, isPro: true };
      await db.users.update(user.id, { isPro: true });
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, signed: !!user, loading, login, register, logout, addXP, upgradeUser }}>
      {children}
      <AnimatePresence>
        {levelUpData && (
          <ToastContainer
            initial={{ opacity: 0, y: -50, scale: 0.5, x: '-50%' }}
            animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, y: -50, scale: 0.5, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          >
            <IconCircle>
              <Trophy size={20} />
            </IconCircle>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#04D361', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Conquista Desbloqueada</div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Você alcançou o Nível {levelUpData}!</div>
            </div>
          </ToastContainer>
        )}
      </AnimatePresence>
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
