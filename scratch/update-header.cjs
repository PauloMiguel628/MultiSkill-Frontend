const fs = require('fs');
let code = fs.readFileSync('src/components/Header.jsx', 'utf8');

code = code.replace(
  /<MenuItem>\r?\n\s*<Gift size=\{20\} \/>\r?\n\s*<div>\r?\n\s*<span className="title">Indique e ganhe<\/span>\r?\n\s*<span className="desc">Ganhe benefícios por indicação<\/span>\r?\n\s*<\/div>\r?\n\s*<\/MenuItem>/,
  `<MenuItem onClick={() => {navigate('/indique'); setUserMenuOpen(false);}}>
                    <Gift size={20} />
                    <div>
                      <span className="title">Indique e ganhe</span>
                      <span className="desc">Ganhe benefícios por indicação</span>
                    </div>
                  </MenuItem>`
);

fs.writeFileSync('src/components/Header.jsx', code);
