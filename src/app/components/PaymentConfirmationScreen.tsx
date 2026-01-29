import { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Check, X, Sparkles, AlertCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface PaymentConfirmationScreenProps {
  minutesToGenerate?: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PaymentConfirmationScreen({
  minutesToGenerate = 10,
  onConfirm,
  onCancel
}: PaymentConfirmationScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState<string>(minutesToGenerate.toString());

  // Pricing tiers
  const pricingTiers = [
    { minutes: 10, price: 0.80 },
    { minutes: 50, price: 3.50 },
    { minutes: 100, price: 7.00 }
  ];

  const getCurrentPrice = () => {
    const tier = pricingTiers.find(t => t.minutes === parseInt(selectedMinutes));
    return tier ? tier.price.toFixed(2) : '0.00';
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onConfirm();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border px-4 py-4 flex items-center justify-between z-10">
        <button
          onClick={onCancel}
          disabled={isProcessing}
          className="p-2 hover:bg-muted rounded-full transition-colors disabled:opacity-50"
        >
          <X className="h-5 w-5 text-primary" strokeWidth={2.5} />
        </button>
        <h1 className="text-[18px] font-semibold text-primary tracking-tight">
          Buy Minutes
        </h1>
        <div className="w-9" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 space-y-8">
        {/* Confirmation Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="flex justify-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-accent/20 to-primary/20 rounded-[28px] flex items-center justify-center border border-accent/20 shadow-lg shadow-accent/10">
            <Clock className="h-12 w-12 text-accent" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h2 className="text-[24px] font-semibold text-primary mb-3 tracking-tight">
            Purchase Additional Minutes
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Select how many minutes you'd like to add to your account
          </p>
        </motion.div>

        {/* Minutes Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-[24px] p-6 space-y-5"
        >
          <div>
            <p className="text-sm text-muted-foreground mb-3 font-medium">Select Minutes Package</p>
            <Select value={selectedMinutes} onValueChange={setSelectedMinutes}>
              <SelectTrigger className="h-14 bg-background border-2 border-border hover:border-accent/50 transition-colors rounded-xl text-lg">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10" className="text-lg py-4">
                  <div className="flex items-center justify-between w-full">
                    <span>10 minutes</span>
                    <span className="ml-8 text-accent font-semibold">$0.80</span>
                  </div>
                </SelectItem>
                <SelectItem value="50" className="text-lg py-4">
                  <div className="flex items-center justify-between w-full">
                    <span>50 minutes</span>
                    <span className="ml-8 text-accent font-semibold">$3.50</span>
                  </div>
                </SelectItem>
                <SelectItem value="100" className="text-lg py-4">
                  <div className="flex items-center justify-between w-full">
                    <span>100 minutes</span>
                    <span className="ml-8 text-accent font-semibold">$7.00</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-semibold text-primary">Total Amount</span>
              <span className="text-[28px] font-semibold text-primary tracking-tight">
                ${getCurrentPrice()}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-[24px] overflow-hidden"
        >
          <div className="p-6">
            <p className="text-sm text-muted-foreground mb-3 font-medium">Payment Method</p>
            <div className="flex items-center gap-3 bg-background border border-border rounded-[16px] p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-[12px] flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-[15px] font-medium text-primary">•••• 4242</p>
                <p className="text-sm text-muted-foreground">Expires 12/25</p>
              </div>
              <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <Check className="h-4 w-4 text-accent" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-blue-50 border border-blue-200/50 rounded-[20px] p-5"
        >
          <div className="flex gap-3">
            <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <AlertCircle className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h4 className="text-[15px] font-medium text-blue-900 mb-1">
                Pay-Per-Use Model
              </h4>
              <p className="text-sm text-blue-700 leading-relaxed">
                You'll be charged ${getCurrentPrice()} and receive {selectedMinutes} minutes of video usage. 
                Minutes are added to your account immediately and never expire.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <p className="text-sm font-medium text-muted-foreground mb-3">What You Get</p>
          {[
            'Instant access to minutes',
            'Minutes never expire',
            'No subscription required',
            'Use anytime you want'
          ].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-3 w-3 text-accent" strokeWidth={3} />
              </div>
              <span className="text-[15px] text-muted-foreground">{feature}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 pb-8 pt-4 bg-background border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3"
        >
          <Button
            onClick={handleConfirm}
            disabled={isProcessing}
            className="w-full h-14 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 rounded-[20px] text-[17px] font-semibold disabled:opacity-70"
          >
            {isProcessing ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>
                Processing Payment...
              </>
            ) : (
              <>
                <Check className="h-5 w-5 mr-2" />
                Confirm Purchase - ${getCurrentPrice()}
              </>
            )}
          </Button>

          <Button
            onClick={onCancel}
            disabled={isProcessing}
            variant="ghost"
            className="w-full h-12 text-muted-foreground hover:text-primary rounded-[20px] disabled:opacity-50"
          >
            Cancel
          </Button>
        </motion.div>

        <p className="text-xs text-center text-muted-foreground mt-4 leading-relaxed">
          By confirming, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
