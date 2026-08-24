const fs = require('fs');
let code = fs.readFileSync('src/pages/Plans.jsx', 'utf8');

if (!code.includes('useAuth')) {
  code = code.replace(
    /import \{ Link \} from 'react-router-dom';/,
    "import { Link } from 'react-router-dom';\nimport { useAuth } from '../context/AuthContext';"
  );
  code = code.replace(
    /export const Plans = \(\) => \{/,
    "export const Plans = () => {\n  const { user } = useAuth();"
  );
}

// 1. Update Free plan card (remove current indicator if user is pro, add it if not pro)
code = code.replace(
  /<div className="plan-type current">SEU PLANO ATUAL<\/div>/,
  "{!user?.isPro && <div className=\"plan-type current\">SEU PLANO ATUAL</div>}"
);

// Disable free plan button if user is pro
code = code.replace(
  /<button className="action-btn secondary">Plano atual<\/button>/,
  "<button className=\"action-btn secondary\" disabled={user?.isPro}>{user?.isPro ? 'Plano Inferior' : 'Plano atual'}</button>"
);

// 2. Update Pro plan card
code = code.replace(
  /<div className="badge">RECOMENDADO<\/div>\r?\n\s*<div className="plan-type">MULTISKILL ONE - ASSINATURA ANUAL<\/div>/,
  "{user?.isPro ? <div className=\"plan-type current\" style={{ backgroundColor: '#8257E520', color: '#8257E5' }}>SEU PLANO ATUAL</div> : <div className=\"badge\">RECOMENDADO</div>}\n          <div className=\"plan-type\">MULTISKILL ONE - ASSINATURA ANUAL</div>"
);

// Disable PRO plan button if user is already pro
code = code.replace(
  /<Link to="\/checkout" className="action-btn primary">\r?\n\s*Quero assinar <ArrowRight size=\{18\} \/>\r?\n\s*<\/Link>/g,
  "{user?.isPro ? (\n              <button className=\"action-btn secondary\" disabled style={{ opacity: 0.5, cursor: 'not-allowed', width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #323238', background: '#202024', color: '#C4C4CC', fontWeight: 'bold' }}>Você já é assinante</button>\n            ) : (\n              <Link to=\"/checkout\" className=\"action-btn primary\">\n                Quero assinar <ArrowRight size={18} />\n              </Link>\n            )}"
);

fs.writeFileSync('src/pages/Plans.jsx', code);
