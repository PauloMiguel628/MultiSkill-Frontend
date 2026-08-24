const fs = require('fs');
let code = fs.readFileSync('src/pages/Checkout.jsx', 'utf8');

// 1. Add state variables
code = code.replace(
  /const \[formData, setFormData\] = useState\(\{/,
  `const [addUpsell, setAddUpsell] = useState(false);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const basePrice = 2197;
  const upsellPrice = addUpsell ? 800 : 0;
  const subtotal = basePrice + upsellPrice;
  const total = subtotal - discount;
  const monthly = total / 12;

  const formatBRL = (val) => val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const [formData, setFormData] = useState({`
);

// 2. Replace the main price display at the top of right pane
code = code.replace(
  /<div className=\"price\">12x <span>R\$ 183,08<\/span><\/div>/,
  `<div className="price">12x <span>R$ {formatBRL(monthly)}</span></div>`
);

// 3. Replace UpsellCard
code = code.replace(
  /<UpsellCard>[\s\S]*?<\/UpsellCard>/,
  `<UpsellCard onClick={() => setAddUpsell(!addUpsell)} style={{ borderColor: addUpsell ? '#8257E5' : '#323238', cursor: 'pointer' }}>
              <div className="badge">ADICIONE E ECONOMIZE</div>
              <div className="info">
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: addUpsell ? '#8257E5' : '#FFF' }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', border: '1px solid', borderColor: addUpsell ? '#8257E5' : '#8D8D99', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {addUpsell && <Check size={12} color="#8257E5" />}
                  </div>
                  +2 anos de MultiSkill One
                </h4>
                <p style={{ marginLeft: '1.5rem' }}>Adicione +2 anos de MultiSkill One</p>
              </div>
              <div className="cost">+ R$ 800,00</div>
            </UpsellCard>`
);

// 4. Replace Coupon and Totals block
code = code.replace(
  /<div style=\{\{ display: 'flex', justifyContent: 'space-between', padding: '1\.5rem 0', borderBottom: '1px solid #323238' \}\}>[\s\S]*?R\$ 2\.197,00 no total<\/div>\r?\n\s*<\/div>\r?\n\s*<\/div>/,
  `<div style={{ padding: '1.5rem 0', borderBottom: '1px solid #323238' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#C4C4CC' }}>Cupom</span>
                {!showCouponInput ? (
                  <span style={{ cursor: 'pointer', color: '#8257E5', fontWeight: 'bold' }} onClick={() => setShowCouponInput(true)}>Adicionar cupom</span>
                ) : (
                  discount > 0 && <span style={{ color: '#04D361', fontSize: '0.875rem' }}>Cupom aplicado! (-R$ {formatBRL(discount)})</span>
                )}
              </div>
              {showCouponInput && discount === 0 && (
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <input 
                    type="text" 
                    value={couponCode} 
                    onChange={e => setCouponCode(e.target.value)} 
                    placeholder="Digite seu cupom" 
                    style={{ flex: 1, padding: '0.75rem', background: '#121214', border: '1px solid #323238', borderRadius: '4px', color: '#FFF' }} 
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      if (couponCode.length > 3) {
                        setDiscount(subtotal * 0.1); // 10% discount
                      }
                    }} 
                    style={{ padding: '0.75rem 1.5rem', background: '#323238', border: 'none', borderRadius: '4px', color: '#FFF', cursor: 'pointer', fontWeight: 'bold' }}>
                    Aplicar
                  </button>
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 0' }}>
              <span style={{ color: '#C4C4CC' }}>Subtotal</span>
              <span>R$ {formatBRL(subtotal)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 0', fontWeight: 'bold' }}>
              <span>Total</span>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.25rem' }}>12x R$ {formatBRL(monthly)}</div>
                <div style={{ fontSize: '0.75rem', color: '#8D8D99', fontWeight: 'normal', marginTop: '0.25rem' }}>R$ {formatBRL(total)} no total</div>
              </div>
            </div>`
);

fs.writeFileSync('src/pages/Checkout.jsx', code);
