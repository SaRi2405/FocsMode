import { ArrowLeft, Check, Crown, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useState } from 'react';

interface SubscriptionsScreenProps {
  onNavigate: (screen: string) => void;
  userPlan?: 'freemium' | 'premium';
  onSubscribe?: (plan: string) => void;
}

export function SubscriptionsScreen({ onNavigate, userPlan = 'freemium', onSubscribe }: SubscriptionsScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const isPremium = userPlan === 'premium';

  const plans = [
    {
      id: 'freemium',
      name: 'Freemium',
      price: '$0',
      period: '/month',
      icon: '🎓',
      color: '#4ECDC4',
      gradient: 'from-cyan-400 to-teal-500',
      features: [
        '60 minutes of videos per week',
        'Create playlists',
        'Scroll and watch videos from others',
        'Basic AI summarization',
        'Standard video quality'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$15',
      period: '/month',
      icon: '🥇',
      color: '#FFD700',
      gradient: 'from-yellow-400 to-amber-500',
      popular: true,
      features: [
        '120 minutes of videos per day',
        'Chat with friends',
        'Custom background video by link',
        'Download videos',
        'Offline video viewing',
        'Full scrolling access',
        'Priority support',
        'Ad-free experience'
      ]
    }
  ];

  const handleSubscribe = (planId: string) => {
    if (planId === 'freemium') {
      // Already on freemium, no action needed
      return;
    }
    
    setSelectedPlan(planId);
    if (onSubscribe) {
      onSubscribe(planId);
    }
    // Would trigger payment flow
    onNavigate('payment-methods');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 px-4 py-4 flex items-center gap-4 z-10">
        <button 
          onClick={() => onNavigate('profile')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="h-6 w-6 text-primary" />
        </button>
        <h1 className="text-primary text-xl font-semibold">Plans & Pricing</h1>
      </div>

      <div className="px-4 py-8 max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent/20">
            <Crown className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl text-primary mb-2 font-semibold">Choose Your Plan</h2>
          <p className="text-muted-foreground text-lg">
            Start learning for free or unlock unlimited potential
          </p>
        </motion.div>

        {/* Current Plan Badge */}
        {isPremium && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-yellow-400/20 to-amber-500/20 border-2 border-yellow-500/30 rounded-2xl p-4 mb-6 text-center"
          >
            <div className="flex items-center justify-center gap-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              <p className="text-primary font-semibold">You're on Premium Plan</p>
            </div>
          </motion.div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {plans.map((plan, index) => {
            const isCurrent = userPlan === plan.id;
            const isPopular = plan.popular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl p-8 border-2 transition-all ${
                  isCurrent
                    ? 'border-accent shadow-xl shadow-accent/20 scale-105'
                    : isPopular
                    ? 'border-yellow-400 shadow-xl shadow-yellow-400/20'
                    : 'border-gray-200 hover:border-accent/50 hover:shadow-lg'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-lg">
                    ⭐ Most Popular
                  </div>
                )}

                {/* Current Plan Badge */}
                {isCurrent && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-lg">
                    ✓ Current Plan
                  </div>
                )}

                {/* Icon */}
                <div className="text-center mb-6">
                  <div className="text-6xl mb-3">{plan.icon}</div>
                  <h3 className="text-2xl text-primary font-semibold mb-1">{plan.name}</h3>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground ml-2 text-lg">{plan.period}</span>}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wide">Included</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="h-3.5 w-3.5 text-green-600" strokeWidth={3} />
                        </div>
                        <span className="text-sm text-muted-foreground flex-1">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isCurrent}
                  className={`w-full h-14 text-lg font-semibold rounded-2xl transition-all ${
                    isCurrent
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : isPopular
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:shadow-xl hover:shadow-yellow-400/30 text-white'
                      : 'bg-gradient-to-r from-accent to-primary hover:shadow-xl hover:shadow-accent/30 text-white'
                  }`}
                >
                  {isCurrent ? '✓ Current Plan' : plan.id === 'freemium' ? 'Free Forever' : 'Upgrade to Premium'}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Pay-Per-Use Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-200"
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-2xl text-primary font-semibold mb-2">Need More Minutes?</h3>
            <p className="text-muted-foreground">
              Buy additional minutes anytime with our pay-per-use model
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-primary font-medium">10 minutes</span>
              <span className="text-xl font-semibold text-primary">$0.80</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-primary font-medium">50 minutes</span>
              <span className="text-xl font-semibold text-primary">$3.50</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-primary font-medium">100 minutes</span>
              <span className="text-xl font-semibold text-primary">$7.00</span>
            </div>
          </div>

          <div className="mt-6 bg-purple-100 rounded-2xl p-4 border border-purple-200">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <p className="text-sm text-purple-900 font-medium mb-1">Pay only for what you use</p>
                <p className="text-xs text-purple-700">
                  No commitments, no subscriptions. Purchase additional minutes when your weekly or daily limit runs out.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <h3 className="text-2xl text-primary font-semibold mb-6 text-center">Plan Comparison</h3>
          <div className="bg-white rounded-3xl border-2 border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 text-primary font-semibold">Feature</th>
                  <th className="text-center p-4 text-primary font-semibold">Freemium</th>
                  <th className="text-center p-4 text-primary font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-4 text-muted-foreground">Video Usage</td>
                  <td className="p-4 text-center text-sm">60 min/week</td>
                  <td className="p-4 text-center text-sm font-semibold text-accent">120 min/day</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Create Playlists</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Scroll & Watch Videos</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Chat with Friends</td>
                  <td className="p-4 text-center"><Lock className="h-5 w-5 text-gray-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Download Videos</td>
                  <td className="p-4 text-center"><Lock className="h-5 w-5 text-gray-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Custom Background Videos</td>
                  <td className="p-4 text-center"><Lock className="h-5 w-5 text-gray-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Offline Viewing</td>
                  <td className="p-4 text-center"><Lock className="h-5 w-5 text-gray-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8 text-sm text-muted-foreground"
        >
          <p className="flex items-center justify-center gap-4 flex-wrap">
            <span>✓ Cancel anytime</span>
            <span>•</span>
            <span>✓ 30-day money-back guarantee</span>
            <span>•</span>
            <span>✓ Secure payments</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}