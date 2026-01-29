import { motion } from 'motion/react';
import { Zap, CreditCard, Check, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface PaywallScreenProps {
  minutesUsed: number;
  onContinue: () => void;
  onGoBack: () => void;
}

export function PaywallScreen({ minutesUsed, onContinue, onGoBack }: PaywallScreenProps) {
  const weeklyLimit = 60; // 60 minutes per week for freemium

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent via-accent/95 to-primary px-6 pt-12 pb-16 rounded-b-[32px] shadow-xl shadow-accent/10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-[24px] flex items-center justify-center mx-auto mb-6 border border-white/30 shadow-lg"
        >
          <Zap className="h-10 w-10 text-white" fill="currentColor" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[28px] font-semibold text-white text-center mb-3 tracking-tight"
        >
          You've Reached Your Weekly Limit
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/85 text-center text-[15px] leading-relaxed"
        >
          Great job! You've used {minutesUsed} of {weeklyLimit} free minutes this week.
          <br />
          Continue learning with our pay-per-use model or upgrade to Premium.
        </motion.p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 space-y-8">
        {/* Usage Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-primary/8 to-accent/8 rounded-[24px] p-6 border border-primary/10"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Free Minutes Used This Week</p>
              <p className="text-[32px] font-semibold text-primary">
                {minutesUsed} / {weeklyLimit} min
              </p>
            </div>
            <div className="w-16 h-16 bg-accent/20 rounded-[20px] flex items-center justify-center">
              <span className="text-3xl">🎓</span>
            </div>
          </div>
          <div className="bg-muted rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-accent to-primary h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(minutesUsed / weeklyLimit) * 100}%` }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Pay-Per-Use Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-primary text-[22px] font-semibold tracking-tight mb-4">
            Buy Additional Minutes
          </h2>

          <div className="bg-card border border-border rounded-[24px] overflow-hidden space-y-3 p-6">
            <div className="flex items-center justify-between py-3 border-b border-border/50">
              <span className="text-[15px] text-muted-foreground">10 minutes</span>
              <span className="text-[17px] font-semibold text-primary">$0.80</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border/50">
              <span className="text-[15px] text-muted-foreground">50 minutes</span>
              <span className="text-[17px] font-semibold text-primary">$3.50</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-[15px] text-muted-foreground">100 minutes</span>
              <span className="text-[17px] font-semibold text-primary">$7.00</span>
            </div>
          </div>
        </motion.div>

        {/* Premium Option */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-[24px] p-6 border-2 border-purple-500/20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" fill="currentColor" />
            </div>
            <div className="flex-1">
              <h3 className="text-primary font-semibold text-[17px]">Or Upgrade to Premium</h3>
              <p className="text-sm text-muted-foreground">120 minutes/day + unlimited features</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold text-primary">$15</p>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <h3 className="text-primary font-medium text-[17px] mb-4">What's Included</h3>
          {[
            'Pay only for what you use',
            'No monthly commitments',
            'Same AI-powered features',
            'Instant access to minutes'
          ].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="h-4 w-4 text-accent" strokeWidth={2.5} />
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
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <Button
            onClick={onContinue}
            className="w-full h-14 bg-gradient-to-r from-accent to-primary hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 rounded-[20px] text-[17px] font-semibold"
          >
            <CreditCard className="h-5 w-5 mr-2" />
            Buy Additional Minutes
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>

          <Button
            onClick={onGoBack}
            variant="ghost"
            className="w-full h-12 text-muted-foreground hover:text-primary rounded-[20px]"
          >
            Go Back
          </Button>
        </motion.div>

        <p className="text-xs text-center text-muted-foreground mt-4 leading-relaxed">
          Your weekly free minutes reset every Monday.
          <br />
          Purchase minutes anytime with no commitments.
        </p>
      </div>
    </div>
  );
}
