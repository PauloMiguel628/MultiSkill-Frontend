import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { db } from './db/db';
import { useEffect } from 'react';

import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { CourseCatalog } from './pages/CourseCatalog';
import { CourseDetails } from './pages/CourseDetails';
import { Player } from './pages/Player';
import { Profile } from './pages/Profile';
import { AdminPanel } from './pages/AdminPanel';
import { Paths } from './pages/Paths';
import { Challenges } from './pages/Challenges';
import { Community } from './pages/Community';
import { Plans } from './pages/Plans';
import { Checkout } from './pages/Checkout';
import { Referrals } from './pages/Referrals';

function App() {
  useEffect(() => {
    const runMigration = async () => {
      const migrated = localStorage.getItem('@MultiSkill:migratedPro');
      if (!migrated) {
        const courses = await db.courses.toArray();
        for (let i = 0; i < courses.length; i++) {
          if (courses[i].id % 2 === 0) { // Make some courses Pro
            await db.courses.update(courses[i].id, { isProOnly: true });
          }
        }
        localStorage.setItem('@MultiSkill:migratedPro', 'true');
      }
    };
    runMigration();
  }, []);
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="trilhas" element={<Paths />} />
            <Route path="cursos" element={<CourseCatalog />} />
            <Route path="cursos/:id" element={<CourseDetails />} />
            <Route path="player/:courseId/:lessonId" element={<Player />} />
            <Route path="desafios" element={<Challenges />} />
            <Route path="comunidade" element={<Community />} />
            <Route path="perfil" element={<Profile />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="planos" element={<Plans />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="indique" element={<Referrals />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
