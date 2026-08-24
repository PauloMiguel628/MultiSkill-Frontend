const fs = require('fs');
let code = fs.readFileSync('src/pages/Checkout.jsx', 'utf8');

// 1. Remove discount state and calculate it dynamically based on couponText
code = code.replace(
  /const \[discount, setDiscount\] = useState\(0\);\r?\n\r?\n\s*const basePrice = 2197;\r?\n\s*const upsellPrice = addUpsell \? 800 : 0;\r?\n\s*const subtotal = basePrice \+ upsellPrice;\r?\n\s*const total = subtotal - discount;/g,
  `const [couponActive, setCouponActive] = useState(false);

  const basePrice = 2197;
  const upsellPrice = addUpsell ? 800 : 0;
  const subtotal = basePrice + upsellPrice;
  const discount = couponActive ? subtotal * 0.1 : 0;
  const total = subtotal - discount;`
);

// 2. Change onClick behavior to setCouponActive
code = code.replace(
  /setDiscount\(subtotal \* 0\.1\); \/\/ 10% discount/g,
  `setCouponActive(true);`
);

// 3. Make sure the toggle of Upsell doesn't break. It uses addUpsell state, which updates subtotal. And since discount is derived, it will automatically adjust if couponActive is true!

fs.writeFileSync('src/pages/Checkout.jsx', code);
