import { useState, useRef, useEffect } from 'react';
import { Heart, Bookmark, Play, Volume2, VolumeX, ArrowLeft, Home as HomeIcon, Plus, User, Library, Download, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeedScreenProps {
  onNavigate: (screen: string) => void;
  userPlan?: 'freemium' | 'premium';
}

interface FocVideo {
  id: string;
  title: string;
  description: string;
  topic: string;
  duration: string;
  likes: number;
  backgroundImage: string;
  backgroundColor: string;
  currentReel: number;
  totalReels: number;
  educationalText: string[];
  videoStyle: 'gradient-flow' | 'wave-pattern' | 'particle-flow' | 'liquid-motion';
}

const mockVideos: FocVideo[] = [
  {
    id: '1',
    title: 'Pythagorean Theorem Explained',
    description: 'Learn the fundamental theorem in geometry in just 60 seconds',
    topic: 'Mathematics',
    duration: '0:45',
    likes: 2453,
    backgroundImage: '',
    backgroundColor: '#FF6B6B',
    currentReel: 2,
    totalReels: 10,
    educationalText: [
      'The Pythagorean theorem states:',
      'a² + b² = c²',
      'Where c is the hypotenuse',
      'and a, b are the other two sides',
      'This works for all right triangles'
    ],
    videoStyle: 'gradient-flow'
  },
  {
    id: '2',
    title: 'Photosynthesis Made Simple',
    description: 'How plants convert sunlight into energy',
    topic: 'Biology',
    duration: '0:52',
    likes: 3241,
    backgroundImage: '',
    backgroundColor: '#4ECDC4',
    currentReel: 5,
    totalReels: 8,
    educationalText: [
      'Photosynthesis is how plants make food',
      '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂',
      'Plants absorb sunlight through chlorophyll',
      'They convert CO₂ and water into glucose',
      'Oxygen is released as a byproduct'
    ],
    videoStyle: 'wave-pattern'
  },
  {
    id: '3',
    title: 'Newton\'s First Law',
    description: 'Understanding inertia and motion',
    topic: 'Physics',
    duration: '0:38',
    likes: 1892,
    backgroundImage: '',
    backgroundColor: '#95E1D3',
    currentReel: 1,
    totalReels: 6,
    educationalText: [
      'Newton\'s First Law: Law of Inertia',
      'An object at rest stays at rest',
      'An object in motion stays in motion',
      'Unless acted upon by an external force',
      'This explains why we wear seatbelts!'
    ],
    videoStyle: 'particle-flow'
  },
  {
    id: '4',
    title: 'World War II Timeline',
    description: 'Key events from 1939-1945',
    topic: 'History',
    duration: '1:15',
    likes: 4521,
    backgroundImage: '',
    backgroundColor: '#F38181',
    currentReel: 3,
    totalReels: 12,
    educationalText: [
      'World War II: Key Timeline',
      '1939 - Germany invades Poland',
      '1941 - Pearl Harbor attacked',
      '1944 - D-Day invasion of Normandy',
      '1945 - War ends in Europe and Pacific'
    ],
    videoStyle: 'liquid-motion'
  }
];

export function FeedScreen({ onNavigate, userPlan }: FeedScreenProps) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());
  const [savedVideos, setSavedVideos] = useState<Set<string>>(new Set());
  const [showNavHint, setShowNavHint] = useState(true);
  const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);

  const currentVideo = mockVideos[currentVideoIndex];

  // Hide nav hint after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNavHint(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-advance text for video-like experience
  useEffect(() => {
    if (!isPlaying) return;
    
    const textTimer = setInterval(() => {
      setCurrentTextIndex((prev) => {
        if (prev < currentVideo.educationalText.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 2500); // Change text every 2.5 seconds

    return () => clearInterval(textTimer);
  }, [isPlaying, currentVideo.educationalText.length]);

  // Reset text index when video changes
  useEffect(() => {
    setCurrentTextIndex(0);
  }, [currentVideoIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const endY = e.changedTouches[0].clientY;
    const diff = startY.current - endY;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentVideoIndex < mockVideos.length - 1) {
        setCurrentVideoIndex(currentVideoIndex + 1);
      } else if (diff < 0 && currentVideoIndex > 0) {
        setCurrentVideoIndex(currentVideoIndex - 1);
      }
    }
  };

  const toggleLike = () => {
    const newLiked = new Set(likedVideos);
    if (newLiked.has(currentVideo.id)) {
      newLiked.delete(currentVideo.id);
    } else {
      newLiked.add(currentVideo.id);
    }
    setLikedVideos(newLiked);
  };

  const handleSave = () => {
    // Check if user has required subscription
    const hasSubscription = userPlan === 'premium'; // In real app, check user's subscription status
    
    if (!hasSubscription) {
      setShowSubscriptionPrompt(true);
      setTimeout(() => setShowSubscriptionPrompt(false), 3000);
    } else {
      const newSaved = new Set(savedVideos);
      if (newSaved.has(currentVideo.id)) {
        newSaved.delete(currentVideo.id);
      } else {
        newSaved.add(currentVideo.id);
      }
      setSavedVideos(newSaved);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Video Container */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="h-full w-full"
      >
        <motion.div
          key={currentVideo.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative h-full w-full flex items-center justify-center overflow-hidden"
        >
          {/* Animated ASMR-style Background */}
          <div className="absolute inset-0">
            {currentVideo.videoStyle === 'gradient-flow' && (
              <motion.div
                className="absolute inset-0"
                style={{
                  background: '#0015CD',
                  backgroundSize: '400% 400%'
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            )}
            
            {currentVideo.videoStyle === 'wave-pattern' && (
              <div className="absolute inset-0" style={{ backgroundColor: '#0015CD' }}>
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 100px)'
                  }}
                  animate={{
                    y: ['0px', '100px']
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </div>
            )}
            
            {currentVideo.videoStyle === 'particle-flow' && (
              <div className="absolute inset-0" style={{ backgroundColor: '#0015CD' }}>
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full opacity-40"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`
                    }}
                    animate={{
                      y: [0, -100, 0],
                      opacity: [0.2, 0.6, 0.2]
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  />
                ))}
              </div>
            )}
            
            {currentVideo.videoStyle === 'liquid-motion' && (
              <div className="absolute inset-0" style={{ backgroundColor: '#0015CD' }}>
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                    backgroundSize: '200% 200%'
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            )}
            
            {/* Subtle overlay for better text contrast */}
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Educational Text Overlay - Scrolling */}
          <div className="relative z-10 flex items-center justify-center h-full w-full px-8">
            <div className="max-w-lg w-full">
              <AnimatePresence mode="wait">
                {isPlaying ? (
                  <motion.div
                    key={currentVideo.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {currentVideo.educationalText.map((text, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.8,
                          duration: 0.5
                        }}
                        className="text-center"
                      >
                        <p 
                          className="text-white text-2xl leading-relaxed drop-shadow-lg"
                          style={{
                            textShadow: '0 2px 8px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)'
                          }}
                        >
                          {text}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <div className="text-white text-center">
                    <div className="text-4xl mb-4">⏸️</div>
                    <h2 className="text-2xl mb-2 drop-shadow-lg">{currentVideo.title}</h2>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Top Navigation Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent z-20">
            <div className="flex justify-between items-center text-white">
              {/* Back Button */}
              <button
                onClick={() => onNavigate('home')}
                className="p-2 bg-white/15 backdrop-blur-sm rounded-full hover:bg-white/25 transition-all"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              {/* Topic Badge - Modern Minimal Design */}
              <div className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-sm text-white/90">{currentVideo.topic}</span>
              </div>

              {/* Progress Indicator - Replaces removed menu icon */}
              <div className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-xs text-white/90">
                  {currentVideo.currentReel} of {currentVideo.totalReels}
                </span>
              </div>
            </div>
          </div>

          {/* Center Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center"
          >
            {!isPlaying && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white/20 backdrop-blur-sm rounded-full p-6"
              >
                <Play className="h-12 w-12 text-white" fill="white" />
              </motion.div>
            )}
          </button>

          {/* Right Side Actions - Simplified */}
          <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center z-10">
            {/* Like */}
            <button onClick={toggleLike} className="flex flex-col items-center gap-1.5">
              <div className={`rounded-full p-3 transition-all ${
                likedVideos.has(currentVideo.id) 
                  ? 'bg-red-500/90 backdrop-blur-sm' 
                  : 'bg-white/15 backdrop-blur-md border border-white/20'
              }`}>
                <Heart 
                  className="h-6 w-6 text-white" 
                  fill={likedVideos.has(currentVideo.id) ? 'white' : 'none'}
                  strokeWidth={2}
                />
              </div>
              <span className="text-white text-xs font-medium">
                {likedVideos.has(currentVideo.id) ? currentVideo.likes + 1 : currentVideo.likes}
              </span>
            </button>

            {/* Save - Triggers subscription prompt */}
            <button onClick={handleSave} className="flex flex-col items-center gap-1.5">
              <div className={`rounded-full p-3 transition-all ${
                savedVideos.has(currentVideo.id) 
                  ? 'bg-accent/90 backdrop-blur-sm' 
                  : 'bg-white/15 backdrop-blur-md border border-white/20'
              }`}>
                <Bookmark 
                  className="h-6 w-6 text-white" 
                  fill={savedVideos.has(currentVideo.id) ? 'white' : 'none'}
                  strokeWidth={2}
                />
              </div>
              <span className="text-white text-xs font-medium">Save</span>
            </button>

            {/* Sound Toggle */}
            <button onClick={() => setIsMuted(!isMuted)} className="flex flex-col items-center gap-1.5">
              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-full p-3">
                {isMuted ? (
                  <VolumeX className="h-6 w-6 text-white" strokeWidth={2} />
                ) : (
                  <Volume2 className="h-6 w-6 text-white" strokeWidth={2} />
                )}
              </div>
            </button>
          </div>

          {/* Subscription Prompt Overlay */}
          <AnimatePresence>
            {showSubscriptionPrompt && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="absolute bottom-40 left-0 right-0 px-6 z-30"
              >
                <div className="bg-gradient-to-br from-accent to-primary rounded-3xl p-6 shadow-2xl border border-white/20 backdrop-blur-xl">
                  <div className="text-center">
                    <div className="text-3xl mb-2">✨</div>
                    <h3 className="text-white text-lg mb-2">Upgrade to Save</h3>
                    <p className="text-white/80 text-sm mb-4">
                      Save and organize your favorite Focs with a Silver or Gold subscription
                    </p>
                    <button
                      onClick={() => {
                        setShowSubscriptionPrompt(false);
                        onNavigate('subscriptions');
                      }}
                      className="w-full bg-white text-primary rounded-2xl py-3 font-medium hover:bg-white/90 transition-colors"
                    >
                      View Plans
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Swipe Hint */}
          <AnimatePresence>
            {showNavHint && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute bottom-28 left-0 right-0 text-center"
              >
                <p className="text-white text-sm opacity-75">Swipe up for next Foc ↑</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Navigation Bar - Consistent with other screens */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-md mx-auto px-6 pb-6 pt-4 bg-gradient-to-t from-gray-900 via-gray-800/95 to-transparent backdrop-blur-sm rounded-t-3xl">
          <div className="flex items-center justify-around">
            <button
              onClick={() => onNavigate('home')}
              className="flex flex-col items-center gap-1.5 py-2 px-3"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-transparent">
                <HomeIcon className="h-5 w-5 text-white/60" strokeWidth={2} />
              </div>
              <span className="text-xs text-white/60">Home</span>
            </button>

            <button
              onClick={() => onNavigate('library')}
              className="flex flex-col items-center gap-1.5 py-2 px-3"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-transparent">
                <Library className="h-5 w-5 text-white/60" strokeWidth={2} />
              </div>
              <span className="text-xs text-white/60">Library</span>
            </button>

            <motion.button
              onClick={() => onNavigate('upload')}
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center gap-1.5 py-2 px-3"
            >
              <div className="w-12 h-12 bg-accent/90 rounded-2xl flex items-center justify-center shadow-md shadow-accent/20 hover:bg-accent transition-colors">
                <Plus className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xs text-white/80">Upload</span>
            </motion.button>

            <button
              onClick={() => onNavigate('profile')}
              className="flex flex-col items-center gap-1.5 py-2 px-3"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-transparent">
                <User className="h-5 w-5 text-white/60" strokeWidth={2} />
              </div>
              <span className="text-xs text-white/60">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}