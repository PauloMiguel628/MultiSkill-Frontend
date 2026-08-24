const fs = require('fs');
let code = fs.readFileSync('src/pages/CourseCatalog.jsx', 'utf8');

if (!code.includes('useAuth')) {
  code = code.replace(
    /import { db } from '\.\.\/db\/db';/,
    "import { db } from '../db/db';\nimport { useAuth } from '../context/AuthContext';\nimport { useNavigate } from 'react-router-dom';"
  );
}

if (!code.includes('const { user } = useAuth();')) {
  code = code.replace(
    /export const CourseCatalog = \(\) => {/,
    "export const CourseCatalog = () => {\n  const { user } = useAuth();\n  const navigate = useNavigate();"
  );
}

code = code.replace(
  /<Link key=\{course\.id\} to=\{\`\/cursos\/\$\{course\.id\}\`\}>/g,
  `<div key={course.id} onClick={(e) => {
              if (course.isProOnly && !user?.isPro) {
                e.preventDefault();
                navigate('/planos');
              } else {
                navigate(\`/cursos/\${course.id}\`);
              }
            }} style={{ textDecoration: 'none', color: 'inherit' }}>`
);

code = code.replace(
  /<\/Link>/g,
  `</div>`
);

code = code.replace(
  /<div className="tags">/g,
  `<div className="tags">
                    {course.isProOnly ? (
                      <span style={{ backgroundColor: '#8257E520', color: '#8257E5', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>MultiSkill ONE</span>
                    ) : (
                      <span style={{ backgroundColor: '#04D36120', color: '#04D361', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Gratuito</span>
                    )}`
);

fs.writeFileSync('src/pages/CourseCatalog.jsx', code);
