import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { db } from '../db/db';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MessageSquare, ThumbsUp, Reply } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CommunityContainer = styled(motion.div)`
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

const PostCard = styled(Card)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .author {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.5rem;

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: ${({ theme }) => theme.colors.primary};
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
    }
    
    div {
      display: flex;
      flex-direction: column;
      
      span.name { font-weight: 600; }
      span.time { font-size: 0.75rem; color: ${({ theme }) => theme.colors.textSecondary}; }
    }
  }

  h3 {
    font-size: 1.25rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }

  .actions {
    display: flex;
    gap: 1.5rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid ${({ theme }) => theme.colors.border}40;
    
    button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-weight: 500;
      
      &:hover { color: ${({ theme }) => theme.colors.primary}; }
    }
  }
`;

export const Community = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const loadPosts = async () => {
      const data = await db.posts.toArray();
      // Mock author names for display since we didn't join tables
      const postsWithAuthor = data.map(p => ({
        ...p,
        authorName: p.userId === 1 ? 'Admin User' : 'Aluno',
      }));
      setPosts(postsWithAuthor);
    };
    loadPosts();
  }, []);

  return (
    <CommunityContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Header>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <h1>Comunidade</h1>
            <p>Conecte-se, tire dúvidas e compartilhe conhecimento.</p>
          </div>
          <Button variant="accent"><MessageSquare size={18} /> Nova Discussão</Button>
        </div>
      </Header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {posts.map(post => (
          <PostCard key={post.id}>
            <div className="author">
              <div className="avatar">{post.authorName.charAt(0)}</div>
              <div>
                <span className="name">{post.authorName}</span>
                <span className="time">Há algumas horas</span>
              </div>
            </div>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div className="actions">
              <button><ThumbsUp size={18} /> {post.likes} Curtidas</button>
              <button><Reply size={18} /> {post.replies} Respostas</button>
            </div>
          </PostCard>
        ))}
        {posts.length === 0 && <p style={{color: '#a0a0a0'}}>Nenhuma postagem ainda.</p>}
      </div>
    </CommunityContainer>
  );
};
