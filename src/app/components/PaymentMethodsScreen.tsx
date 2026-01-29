import { ArrowLeft, CreditCard, Smartphone, Wallet, Plus, Check } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface PaymentMethodsScreenProps {
  onNavigate: (screen: string) => void;
  onPaymentAdded?: () => void;
}

export function PaymentMethodsScreen({ onNavigate, onPaymentAdded }: PaymentMethodsScreenProps) {
  const [showAddCard, setShowAddCard] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [otp, setOtp] = useState('');

  const savedCards = [
    { id: 1, type: 'Visa', last4: '4242', expiry: '12/25' },
  ];

  const digitalWallets = [
    { id: 'apple-pay', name: 'Apple Pay', icon: '🍎', available: true },
    { id: 'google-pay', name: 'Google Pay', icon: 'G', available: true },
    { id: 'paypal', name: 'PayPal', icon: 'P', available: true },
  ];

  const handleAddCard = () => {
    // Validate card details
    if (cardNumber && expiry && cvv && cardholderName) {
      setShowOTP(true);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      // Success
      if (onPaymentAdded) {
        onPaymentAdded();
      }
      onNavigate('success-payment');
    }
  };

  if (showOTP) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-4">
          <button 
            onClick={() => setShowOTP(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-6 w-6 text-primary" />
          </button>
          <h1 className="text-primary">Verify OTP</h1>
        </div>

        <div className="px-6 py-12 max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Smartphone className="h-10 w-10 text-accent" />
            </div>
            <h2 className="text-2xl text-primary mb-2">Enter Verification Code</h2>
            <p className="text-muted-foreground mb-8">
              We've sent a 6-digit code to your phone
            </p>

            <Input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              className="h-16 text-center text-2xl tracking-widest mb-6"
            />

            <Button
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6}
              className="w-full h-14 bg-accent hover:bg-accent/90"
            >
              Verify & Add Card
            </Button>

            <button className="mt-4 text-sm text-accent">
              Resend Code
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (showAddCard) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-4">
          <button 
            onClick={() => setShowAddCard(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-6 w-6 text-primary" />
          </button>
          <h1 className="text-primary">Add Card</h1>
        </div>

        <div className="px-6 py-8 max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Card Preview */}
            <div className="bg-gradient-to-br from-accent to-primary rounded-3xl p-6 text-white mb-8 aspect-video flex flex-col justify-between shadow-xl">
              <div className="flex justify-between items-start">
                <div className="text-2xl">💳</div>
                <div className="text-sm opacity-80">VISA</div>
              </div>
              <div>
                <p className="text-xl tracking-wider mb-4">
                  {cardNumber || '•••• •••• •••• ••••'}
                </p>
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs opacity-60">CARDHOLDER</p>
                    <p className="text-sm">{cardholderName || 'YOUR NAME'}</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-60">EXPIRES</p>
                    <p className="text-sm">{expiry || 'MM/YY'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Form */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="card-number">Card Number</Label>
                <Input
                  id="card-number"
                  type="text"
                  inputMode="numeric"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\s/g, '');
                    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                    setCardNumber(formatted);
                  }}
                  placeholder="1234 5678 9012 3456"
                  className="h-12 bg-input-background border-0"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setExpiry(value);
                    }}
                    placeholder="MM/YY"
                    className="h-12 bg-input-background border-0"
                  />
                </div>

                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    type="text"
                    inputMode="numeric"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                    placeholder="123"
                    className="h-12 bg-input-background border-0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="cardholder">Cardholder Name</Label>
                <Input
                  id="cardholder"
                  type="text"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
                  placeholder="JOHN DOE"
                  className="h-12 bg-input-background border-0"
                />
              </div>
            </div>

            <Button
              onClick={handleAddCard}
              disabled={!cardNumber || !expiry || !cvv || !cardholderName}
              className="w-full h-14 bg-accent hover:bg-accent/90"
            >
              Add Card
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-4">
        <button 
          onClick={() => onNavigate('settings')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="h-6 w-6 text-primary" />
        </button>
        <h1 className="text-primary">Payment Methods</h1>
      </div>

      <div className="px-4 py-8 max-w-2xl mx-auto space-y-8">
        {/* Saved Cards */}
        {savedCards.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-sm text-muted-foreground mb-3 px-2">Saved Cards</h2>
            <div className="space-y-3">
              {savedCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-primary">{card.type} •••• {card.last4}</p>
                    <p className="text-sm text-muted-foreground">Expires {card.expiry}</p>
                  </div>
                  <Check className="h-5 w-5 text-green-500" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Digital Wallets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-sm text-muted-foreground mb-3 px-2">Digital Wallets</h2>
          <div className="grid grid-cols-1 gap-3">
            {digitalWallets.map((wallet) => (
              <button
                key={wallet.id}
                className="bg-white border-2 border-gray-200 hover:border-accent rounded-2xl p-4 flex items-center gap-4 transition-all"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                  {wallet.icon}
                </div>
                <p className="flex-1 text-left text-primary">{wallet.name}</p>
                <Plus className="h-5 w-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Add Card Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            onClick={() => setShowAddCard(true)}
            variant="outline"
            className="w-full h-14 border-2 border-dashed border-gray-300 hover:border-accent"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Card
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
