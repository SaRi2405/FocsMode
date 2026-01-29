import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface SuccessScreenProps {
  type: 'subscription' | 'payment';
  onComplete: () => void;
}

export function SuccessScreen({ type, onComplete }: SuccessScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const messages = {
    subscription: {
      title: 'Congratulations!',
      subtitle: 'You have successfully subscribed',
      description: 'Enjoy all your premium benefits'
    },
    payment: {
      title: 'Payment Added!',
      subtitle: 'Your payment method has been added',
      description: 'You can now make purchases'
    }
  };

  const message = messages[type];

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/10 via-white to-primary/10 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Confetti Effect */}
        <div className="relative mb-8">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0, 
                y: 0,
                x: 0,
                scale: 0
              }}
              animate={{ 
                opacity: [0, 1, 0],
                y: -100 - Math.random() * 100,
                x: (Math.random() - 0.5) * 200,
                scale: [0, 1, 0.5],
                rotate: Math.random() * 360
              }}
              transition={{ 
                duration: 1.5,
                delay: i * 0.05,
                ease: "easeOut"
              }}
              className="absolute left-1/2 top-1/2"
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: ['#00bcd4', '#1a237e', '#FFD700', '#FF6B6B'][i % 4]
              }}
            />
          ))}

          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="relative z-10"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
              >
                <Check className="h-16 w-16 text-white" strokeWidth={3} />
              </motion.div>
            </div>

            {/* Sparkles around success icon */}
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
              className="absolute -top-2 -right-2 text-yellow-400"
            >
              <Sparkles className="h-8 w-8" fill="currentColor" />
            </motion.div>

            <motion.div
              animate={{ 
                rotate: -360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, delay: 1 }
              }}
              className="absolute -bottom-2 -left-2 text-yellow-400"
            >
              <Sparkles className="h-8 w-8" fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h1 className="text-3xl text-primary mb-2">{message.title}</h1>
          <p className="text-xl text-accent mb-2">{message.subtitle}</p>
          <p className="text-muted-foreground mb-8">{message.description}</p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={onComplete}
              className="px-8 h-12 bg-gradient-to-r from-accent to-primary hover:shadow-lg"
            >
              Continue
            </Button>
          </motion.div>
        </motion.div>

        {/* Auto-redirect indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8"
        >
          <p className="text-sm text-muted-foreground">
            Redirecting automatically in 3 seconds...
          </p>
          <div className="w-full h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, ease: "linear" }}
              className="h-full bg-accent rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
