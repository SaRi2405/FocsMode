import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, FileText, Volume2, Video, CheckCircle } from 'lucide-react';

interface ProcessingScreenProps {
  onComplete: () => void;
}

const processingSteps = [
  { id: 1, icon: FileText, label: 'Analyzing content', duration: 2000 },
  { id: 2, icon: Sparkles, label: 'Extracting key points', duration: 2000 },
  { id: 3, icon: Volume2, label: 'Generating voiceover', duration: 2500 },
  { id: 4, icon: Video, label: 'Creating your Focs', duration: 2500 }
];

export function ProcessingScreen({ onComplete }: ProcessingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let totalDuration = 0;
    const intervals: NodeJS.Timeout[] = [];

    processingSteps.forEach((step, index) => {
      const timeout = setTimeout(() => {
        setCurrentStep(index + 1);
      }, totalDuration);
      intervals.push(timeout);
      totalDuration += step.duration;
    });

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, totalDuration / 100);

    // Complete after all steps
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, totalDuration + 1000);

    return () => {
      intervals.forEach(clearTimeout);
      clearInterval(progressInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/10 via-white to-primary/10 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Main Icon */}
        <div className="flex justify-center mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="bg-accent/20 rounded-full p-8"
          >
            <Sparkles className="h-16 w-16 text-accent" />
          </motion.div>
        </div>

        {/* Title */}
        <h2 className="text-2xl text-center text-primary mb-2">
          Creating Your Learning Focs
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Our AI is working its magic...
        </p>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-center text-sm text-muted-foreground mt-2">
            {progress}%
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {processingSteps.map((step, index) => {
            const isActive = index === currentStep - 1;
            const isComplete = index < currentStep - 1;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                  isActive
                    ? 'bg-accent/10 border-2 border-accent'
                    : isComplete
                    ? 'bg-green-50 border-2 border-green-200'
                    : 'bg-gray-50 border-2 border-transparent'
                }`}
              >
                <div
                  className={`rounded-full p-3 ${
                    isActive
                      ? 'bg-accent'
                      : isComplete
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle className="h-6 w-6 text-white" />
                  ) : (
                    <step.icon
                      className={`h-6 w-6 ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`${
                      isActive || isComplete
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
                {isActive && (
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-accent text-sm"
                  >
                    Processing...
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Fun Fact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 bg-primary/5 rounded-xl p-4 text-center"
        >
          <p className="text-sm text-muted-foreground">
            💡 <span className="text-primary">Did you know?</span> The average person's attention span is just 8 seconds. That's why we create bite-sized learning content!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
