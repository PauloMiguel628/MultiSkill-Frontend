const fs = require('fs');
let code = fs.readFileSync('src/components/Sidebar.jsx', 'utf8');

code = code.replace(
  /\{isCollapsed \? \(\r?\n\s*<PromoIconOnly title=\"Indique e ganhe\">\r?\n\s*<Gift size=\{20\} \/>\r?\n\s*<\/PromoIconOnly>\r?\n\s*\) : \(\r?\n\s*<PromoCard>\r?\n\s*<div className=\"header-bg\">\r?\n\s*Indique e ganhe\r?\n\s*<\/div>\r?\n\s*<div className=\"body\">\r?\n\s*<p>Convide amigos, ganhe pontos e troque por prêmios e benefícios!<\/p>\r?\n\s*<button>\r?\n\s*<Gift size=\{16\} \/>\r?\n\s*Indicação\r?\n\s*<\/button>\r?\n\s*<\/div>\r?\n\s*<\/PromoCard>\r?\n\s*\)\}/,
  `{isCollapsed ? (
        <Link to="/indique" style={{ textDecoration: 'none' }}>
          <PromoIconOnly title="Indique e ganhe" as="div" style={{ cursor: 'pointer' }}>
            <Gift size={20} />
          </PromoIconOnly>
        </Link>
      ) : (
        <Link to="/indique" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', marginTop: '2rem' }}>
          <PromoCard style={{ margin: '0 1rem', cursor: 'pointer' }}>
            <div className="header-bg">
              Indique e ganhe
            </div>
            <div className="body">
              <p>Convide amigos, ganhe pontos e troque por prêmios e benefícios!</p>
              <button>
                <Gift size={16} />
                Indicação
              </button>
            </div>
          </PromoCard>
        </Link>
      )}`
);

// To fix styling issue where we removed margin: 2rem 1rem 0 1rem from PromoCard, we passed it inline! But the template replacement will work.
fs.writeFileSync('src/components/Sidebar.jsx', code);
