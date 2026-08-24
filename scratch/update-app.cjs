const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf8');

if (!code.includes("import { db } from './db/db';")) {
  code = code.replace(
    /import \{ Layout \} from '\.\/components\/Layout';/,
    "import { Layout } from './components/Layout';\nimport { db } from './db/db';\nimport { useEffect } from 'react';"
  );
}

if (!code.includes('runMigration')) {
  code = code.replace(
    /function App\(\) \{/,
    `function App() {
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
  }, []);`
  );
}

fs.writeFileSync('src/App.jsx', code);
