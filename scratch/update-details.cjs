const fs = require('fs');
let code = fs.readFileSync('src/pages/CourseDetails.jsx', 'utf8');

code = code.replace(
  /setCourse\(courseData\);/g,
  `if (courseData && courseData.isProOnly && !user?.isPro) {
          navigate('/planos');
          return;
        }
        setCourse(courseData);`
);

fs.writeFileSync('src/pages/CourseDetails.jsx', code);
