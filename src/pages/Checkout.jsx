import { useAuth } from '../context/AuthContext';
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck, Check, ArrowRight, Smartphone, Mail, User, MapPin } from 'lucide-react';

const CheckoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

const LeftPane = styled.div`
  flex: 1;
  padding: 4rem;
  background: ${({ theme }) => theme.colors.background};
  border-right: 1px solid ${({ theme }) => theme.colors.border}40;
  
  @media (max-width: 1024px) {
    padding: 2rem;
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border}40;
  }
`;

const RightPane = styled.div`
  flex: 1;
  padding: 4rem;
  background: ${({ theme }) => theme.colors.cardBackground}; 
  
  @media (max-width: 1024px) {
    padding: 2rem;
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SummarySection = styled.div`
  .label {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 0.5rem;
  }
  
  .price {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    
    span {
      font-size: 1.25rem;
      color: ${({ theme }) => theme.colors.textSecondary};
      font-weight: 400;
    }
  }
  
  .items-title {
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }
`;

const ItemCard = styled.div`
  background: ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  .info {
    h4 {
      font-size: 1rem;
      margin-bottom: 0.25rem;
    }
    p {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.textSecondary};
    }
  }
  
  .cost {
    font-weight: 600;
  }
`;

const UpsellCard = styled(ItemCard)`
  background: transparent;
  border: 1px dashed ${({ theme }) => theme.colors.accent}80;
  position: relative;
  cursor: pointer;
  
  .badge {
    position: absolute;
    top: -10px;
    left: 20px;
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    text-transform: uppercase;
  }
`;

const FormSection = styled.div`
  max-width: 500px;
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    
    h3 {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: ${({ theme }) => theme.colors.textSecondary};
    }
    
    .secure {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: #04D361;
    }
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 0.5rem;
    
    span {
      color: #E02041;
    }
  }
  
  input {
    width: 100%;
    background: ${({ theme }) => theme.colors.cardBackground};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 6px;
    padding: 1rem;
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const PaymentMethods = styled.div`
  margin-top: 3rem;
  
  h3 {
    font-size: 1.125rem;
    margin-bottom: 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .icons {
      display: flex;
      gap: 0.5rem;
      opacity: 0.5;
    }
  }
`;

const RadioCard = styled.div`
  background: ${({ theme }) => theme.colors.cardBackground};
  border: 1px solid ${props => props.selected ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  cursor: pointer;
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${props => props.selected ? '1.5rem' : '0'};
    
    .left {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-weight: 600;
      
      .radio {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 2px solid ${props => props.selected ? props.theme.colors.primary : props.theme.colors.border};
        position: relative;
        
        &::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: ${({ theme }) => theme.colors.primary};
          display: ${props => props.selected ? 'block' : 'none'};
        }
      }
    }
    
    .right {
      font-size: 0.875rem;
      color: ${({ theme }) => theme.colors.textSecondary};
    }
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 1.25rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1.125rem;
  font-weight: 600;
  margin-top: 2rem;
  cursor: pointer;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SuccessModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const SuccessModal = styled(motion.div)`
  background: ${({ theme }) => theme.colors.cardBackground};
  padding: 3rem;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  max-width: 400px;
  width: 90%;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.primary}40;
  box-shadow: 0 0 50px rgba(130, 87, 229, 0.2);
  
  .icon-wrapper {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: #04D36120;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    
    svg {
      color: #04D361;
    }
  }
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 2rem;
    line-height: 1.5;
  }
  
  button {
    width: 100%;
    padding: 1rem;
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
  }
`;



export const Checkout = () => {
  const navigate = useNavigate();
  const { upgradeUser } = useAuth();
  const [method, setMethod] = useState('credit_card');
  const [isSuccess, setIsSuccess] = useState(false);
  const [addUpsell, setAddUpsell] = useState(false);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponActive, setCouponActive] = useState(false);

  const basePrice = 2197;
  const upsellPrice = addUpsell ? 800 : 0;
  const subtotal = basePrice + upsellPrice;
  const discount = couponActive ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const monthly = total / 12;

  const formatBRL = (val) => val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cpf: ''
  });

  const isFormValid = formData.email.length > 5 && formData.name.length > 3 && formData.cpf.length > 5;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setIsSuccess(true);
    }
  };

  const finish = async () => {
    await upgradeUser();
    navigate('/dashboard');
  };

  return (
    <CheckoutContainer>
      <LeftPane>
        <Logo>
          Multi<span>Skill</span>
        </Logo>
        
        <SummarySection>
          <div className="label">Você vai pagar</div>
          <div className="price"><span>12x</span> R$ 183,08</div>
          
          <div className="items-title">ITENS DA COMPRA</div>
          
          <ItemCard>
            <div className="info">
              <h4>MultiSkill ONE - Assinatura anual</h4>
              <p>Saber mais</p>
            </div>
            <div className="cost">R$ 2.197,00</div>
          </ItemCard>
          
          <UpsellCard onClick={() => setAddUpsell(!addUpsell)} style={{ borderColor: addUpsell ? '#8257E5' : '#323238', cursor: 'pointer' }}>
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
            </UpsellCard>
          
          <div style={{ padding: '1.5rem 0', borderBottom: '1px solid #323238' }}>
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
                        setCouponActive(true);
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
            </div>
        </SummarySection>
      </LeftPane>
      
      <RightPane>
        <FormSection>
          <div className="header">
            <h3>INFORMAÇÕES DE COMPRA</h3>
            <div className="secure">Seus dados estão seguros <ShieldCheck size={16} /></div>
          </div>
          
          <form onSubmit={handleCheckout}>
            <FormGroup>
              <label>E-mail <span>*</span></label>
              <input type="email" placeholder="exemplo@mail.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            </FormGroup>
            
            <FormGroup>
              <label>Nome <span>*</span></label>
              <input type="text" placeholder="Seu nome completo" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </FormGroup>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <FormGroup>
                <label>CPF <span>*</span></label>
                <input type="text" placeholder="000.000.000-00" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} required />
              </FormGroup>
              <FormGroup>
                <label>Telefone <span>*</span></label>
                <input type="text" placeholder="+55" />
              </FormGroup>
            </div>
            
            <PaymentMethods>
              <h3>Forma de pagamento</h3>
              
              <RadioCard selected={method === 'credit_card'} onClick={() => setMethod('credit_card')}>
                <div className="header">
                  <div className="left">
                    <div className="radio"></div>
                    <CreditCard size={20} />
                    Cartão de crédito
                  </div>
                  <div className="right">Até 12x sem juros</div>
                </div>
                {method === 'credit_card' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} onClick={e => e.stopPropagation()}>
                    <input 
                      type="text" 
                      placeholder="Nome no cartão" 
                      value={formData.cardName || ''}
                      onChange={e => setFormData({...formData, cardName: e.target.value})}
                      style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #323238', borderRadius: '4px', color: 'white' }} 
                    />
                    <input 
                      type="text" 
                      placeholder="1234 1234 1234 1234" 
                      value={formData.cardNumber || ''}
                      onChange={e => setFormData({...formData, cardNumber: e.target.value})}
                      style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #323238', borderRadius: '4px', color: 'white' }} 
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <input 
                        type="text" 
                        placeholder="MM/AA" 
                        value={formData.cardDate || ''}
                        onChange={e => setFormData({...formData, cardDate: e.target.value})}
                        style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #323238', borderRadius: '4px', color: 'white' }} 
                      />
                      <input 
                        type="text" 
                        placeholder="CVV" 
                        value={formData.cardCvv || ''}
                        onChange={e => setFormData({...formData, cardCvv: e.target.value})}
                        style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid #323238', borderRadius: '4px', color: 'white' }} 
                      />
                    </div>
                  </motion.div>
                )}
              </RadioCard>
              
              <RadioCard selected={method === 'pix'} onClick={() => setMethod('pix')}>
                <div className="header">
                  <div className="left">
                    <div className="radio"></div>
                    Pix
                  </div>
                  <div className="right">10% de desconto</div>
                </div>
              </RadioCard>
              
              <RadioCard selected={method === 'boleto'} onClick={() => setMethod('boleto')}>
                <div className="header">
                  <div className="left">
                    <div className="radio"></div>
                    Boleto
                  </div>
                  <div className="right">10% de desconto</div>
                </div>
              </RadioCard>
            </PaymentMethods>
            
            <SubmitButton 
              type="submit"
              disabled={!isFormValid}
              whileHover={isFormValid ? { scale: 1.02 } : {}}
              whileTap={isFormValid ? { scale: 0.98 } : {}}
            >
              {isFormValid ? 'Finalizar compra' : 'Preencha os dados obrigatórios para continuar'}
            </SubmitButton>
          </form>
        </FormSection>
      </RightPane>

      <AnimatePresence>
        {isSuccess && (
          <SuccessModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SuccessModal
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              <div className="icon-wrapper">
                <Check size={40} />
              </div>
              <h2>Upgrade Concluído!</h2>
              <p>Parabéns! Você agora é um assinante MultiSkill ONE. Aproveite todos os conteúdos e mentorias exclusivas.</p>
              <button onClick={finish}>Ir para a plataforma</button>
            </SuccessModal>
          </SuccessModalOverlay>
        )}
      </AnimatePresence>
    </CheckoutContainer>
  );
};
