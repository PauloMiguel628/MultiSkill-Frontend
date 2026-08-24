const fs = require('fs');
let code = fs.readFileSync('src/pages/CourseCatalog.jsx', 'utf8');

// Add white-space: nowrap to spans in .tags
code = code.replace(
  /font-weight: 500;/g,
  "font-weight: 500;\n        white-space: nowrap;"
);

// Add flex-wrap: wrap to .tags
code = code.replace(
  /gap: 0.5rem;/g,
  "gap: 0.5rem;\n      flex-wrap: wrap;"
);

// Ensure CourseCard fills height
code = code.replace(
  /const CourseCard = styled\(Card\)`/g,
  "const CourseCard = styled(Card)`\n  height: 100%;\n  display: flex;\n  flex-direction: column;"
);

// Ensure wrapper div fills height
code = code.replace(
  /style=\{\{ textDecoration: 'none', color: 'inherit' \}\}/g,
  "style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}"
);

fs.writeFileSync('src/pages/CourseCatalog.jsx', code);
