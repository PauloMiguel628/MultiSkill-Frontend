const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf8');

// 1. Add Import
code = code.replace(
  /import \{ Checkout \} from '\.\/pages\/Checkout';/,
  "import { Checkout } from './pages/Checkout';\nimport { Referrals } from './pages/Referrals';"
);

// 2. Add Route
code = code.replace(
  /<Route path=\"checkout\" element=\{<Checkout \/>\} \/>/,
  "<Route path=\"checkout\" element={<Checkout />} />\n            <Route path=\"indique\" element={<Referrals />} />"
);

fs.writeFileSync('src/App.jsx', code);
