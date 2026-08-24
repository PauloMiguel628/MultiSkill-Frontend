const fs = require('fs');
let code = fs.readFileSync('src/pages/Profile.jsx', 'utf8');

// 1. Add generateCertificate import
if (!code.includes('import { generateCertificate }')) {
  code = code.replace(
    /import \{ db \} from '\.\.\/db\/db';/,
    "import { db } from '../db/db';\nimport { generateCertificate } from '../utils/generateCertificate';\nimport { Download } from 'lucide-react';"
  );
}

// 2. Add completedCourses state
if (!code.includes('completedCourses')) {
  code = code.replace(
    /const \[isCancelModalOpen, setIsCancelModalOpen\] = useState\(false\);/,
    "const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);\n  const [completedCourses, setCompletedCourses] = useState([]);"
  );
}

// 3. Add useEffect to fetch completed courses
if (!code.includes('loadCompletedCourses')) {
  code = code.replace(
    /const handleImageUpload =/,
    `React.useEffect(() => {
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

  const handleImageUpload =`
  );
}

// 4. Add the Tab Button
if (!code.includes('Meus Certificados')) {
  code = code.replace(
    /<button className=\{activeTab === 'conta' \? 'active' : ''\} onClick=\{\(\) => setActiveTab\('conta'\)\}>([\s\S]*?)<\/button>/,
    `<button className={activeTab === 'conta' ? 'active' : ''} onClick={() => setActiveTab('conta')}>$1</button>
          <button className={activeTab === 'certificados' ? 'active' : ''} onClick={() => setActiveTab('certificados')}>
            <Award size={16} style={{marginRight: 6, marginBottom: -2}} /> Meus Certificados
          </button>`
  );
}

// 5. Add the Content
if (!code.includes('activeTab === \'certificados\'')) {
  code = code.replace(
    /<\/ContentCard>/,
    `{activeTab === 'certificados' && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            <h2>Meus Certificados</h2>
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
                      Concluído em {new Date(item.completedAt).toLocaleDateString('pt-BR')}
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
      </ContentCard>`
  );
}

fs.writeFileSync('src/pages/Profile.jsx', code);
