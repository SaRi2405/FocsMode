import { useState } from 'react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { Brain, Zap, Target, Play, BookOpen, Clock, TrendingUp } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const onboardingSlides = [
  {
    id: 1,
    headline: 'Learn while you scroll',
    subheadline: 'Turn distractions into focus',
    description: 'Educational content in the format you already love',
    illustration: 'scroll',
    color: '#00bcd4'
  },
  {
    id: 2,
    headline: 'AI does the work',
    subheadline: 'Upload anything, learn everything',
    description: 'Books, lectures, articles → bite-sized video lessons',
    illustration: 'ai',
    color: '#1a237e'
  },
  {
    id: 3,
    headline: 'Learn in minutes, not hours',
    subheadline: 'Perfect for your busy life',
    description: 'On the bus, in bed, during breaks—learning fits your schedule with FocsMode',
    illustration: 'time',
    color: '#B8E6F0'
  }
];

// Custom Illustration Components
const ScrollIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Phone Frame */}
    <div className="relative w-48 h-80 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-gray-800">
      {/* Video Cards Scrolling */}
      <motion.div
        animate={{ y: [0, -100, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <div className="absolute top-0 w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
          <BookOpen className="w-16 h-16 text-white" />
        </div>
        <div className="absolute top-full w-full h-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
          <Brain className="w-16 h-16 text-white" />
        </div>
      </motion.div>
      
      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow-lg"
      >
        <Play className="w-4 h-4 text-accent" />
      </motion.div>
    </div>

    {/* Floating Elements */}
    <motion.div
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
      className="absolute top-8 left-4 bg-accent/20 rounded-2xl p-3 backdrop-blur-sm"
    >
      <Zap className="w-8 h-8 text-accent" />
    </motion.div>

    <motion.div
      animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
      className="absolute bottom-12 right-4 bg-primary/20 rounded-2xl p-3 backdrop-blur-sm"
    >
      <TrendingUp className="w-8 h-8 text-primary" />
    </motion.div>
  </div>
);

const AIIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Central Brain Icon */}
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="relative w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-2xl"
    >
      <Brain className="w-16 h-16 text-white" />
      
      {/* Sparkle Effects */}
      <motion.div
        animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
        className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-300 rounded-full"
      />
      <motion.div
        animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
        className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-300 rounded-full"
      />
    </motion.div>

    {/* Orbiting Elements */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute w-64 h-64"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-white rounded-2xl p-3 shadow-lg">
        <BookOpen className="w-6 h-6 text-accent" />
      </div>
    </motion.div>

    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 1 }}
      className="absolute w-64 h-64"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-white rounded-2xl p-3 shadow-lg">
        <Play className="w-6 h-6 text-primary" />
      </div>
    </motion.div>

    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 2 }}
      className="absolute w-64 h-64"
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-3 shadow-lg">
        <Zap className="w-6 h-6 text-accent" />
      </div>
    </motion.div>
  </div>
);

const TimeIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Clock Circle */}
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="w-40 h-40 rounded-full border-8 border-accent/30 border-t-accent"
      />
      
      {/* Center Clock */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-xl">
          <Clock className="w-16 h-16 text-white" />
        </div>
      </div>
    </div>

    {/* Time Indicators */}
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="absolute top-8 left-8 bg-white rounded-xl p-3 shadow-lg"
    >
      <div className="text-2xl">☕</div>
      <p className="text-xs text-muted-foreground mt-1">5 min</p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className="absolute top-8 right-8 bg-white rounded-xl p-3 shadow-lg"
    >
      <div className="text-2xl">🚌</div>
      <p className="text-xs text-muted-foreground mt-1">10 min</p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-xl p-3 shadow-lg"
    >
      <div className="text-2xl">🛏️</div>
      <p className="text-xs text-muted-foreground mt-1">15 min</p>
    </motion.div>

    {/* Floating Check Marks */}
    <motion.div
      animate={{ y: [-10, 10, -10], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-12 left-8 text-green-500 text-3xl"
    >
      ✓
    </motion.div>

    <motion.div
      animate={{ y: [10, -10, 10], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      className="absolute bottom-12 right-8 text-green-500 text-3xl"
    >
      ✓
    </motion.div>
  </div>
);

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const slide = onboardingSlides[currentSlide];

  const renderIllustration = () => {
    switch (slide.illustration) {
      case 'scroll':
        return <ScrollIllustration />;
      case 'ai':
        return <AIIllustration />;
      case 'time':
        return <TimeIllustration />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-10">
        <Button variant="ghost" onClick={handleSkip} className="text-primary">
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md flex flex-col items-center text-center"
        >
          {/* Illustration Container */}
          <div className="w-full aspect-square mb-8 flex items-center justify-center">
            {renderIllustration()}
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl mb-3 text-primary"
          >
            {slide.headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl mb-4 text-accent"
          >
            {slide.subheadline}
          </motion.h2>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground max-w-sm"
          >
            {slide.description}
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <div className="px-6 pb-12">
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {onboardingSlides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-8 bg-accent' 
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <Button 
          onClick={handleNext}
          className="w-full h-14 bg-accent hover:bg-accent/90"
        >
          {currentSlide === onboardingSlides.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  );
}