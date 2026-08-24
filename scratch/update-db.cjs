const fs = require('fs');
let code = fs.readFileSync('src/db/db.js', 'utf8');

code = code.replace(
  /pathId: pathReact, duration: 720/g,
  'pathId: pathReact, isProOnly: true, duration: 720'
);

code = code.replace(
  /pathId: pathNode, duration: 1200/g,
  'pathId: pathNode, isProOnly: true, duration: 1200'
);

code = code.replace(
  /pathId: pathReactNative, duration: 650/g,
  'pathId: pathReactNative, isProOnly: true, duration: 650'
);

code = code.replace(
  /pathId: pathAI, duration: 800/g,
  'pathId: pathAI, isProOnly: true, duration: 800'
);

fs.writeFileSync('src/db/db.js', code);
