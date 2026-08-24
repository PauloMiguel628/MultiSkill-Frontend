const fs = require('fs');
let code = fs.readFileSync('src/pages/Profile.jsx', 'utf8');

code = code.replace(
  /value=\{\'@\' \+ user\.email\.split\(\'@\'\)\[0\]\}\r?\n\s*<div>\r?\n\s*<h3 style=\{\{ fontSize: \'1\.125rem\', marginBottom: \'0\.25rem\' \}\}>\{item\.course\.title\}<\/h3>\r?\n\s*<p style=\{\{ fontSize: \'0\.875rem\', color: \'#8D8D99\' \}\}>\r?\n\s*Conclu.do em \{item\.completedAt \? new Date\(item\.completedAt\)\.toLocaleDateString\('pt-BR'\) : 'Data Indispon.vel'\}\r?\n\s*<\/p>\r?\n\s*<\/div>\r?\n\s*disabled/g,
  `value={'@' + user.email.split('@')[0]}
                disabled`
);

code = code.replace(
  /Concluído em \{new Date\(item\.completedAt\)\.toLocaleDateString\('pt-BR'\)\}/g,
  `Concluído em {item.completedAt ? new Date(item.completedAt).toLocaleDateString('pt-BR') : 'Data Indisponível'}`
);

fs.writeFileSync('src/pages/Profile.jsx', code);
