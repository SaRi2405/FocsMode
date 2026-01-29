import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { X, Sparkles, Upload as UploadIcon, Crown, Play, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Input } from './ui/input';

interface CustomizeScreenProps {
  onNavigate: (screen: string) => void;
  onGenerate: () => void;
  userPlan?: 'freemium' | 'premium';
}

export function CustomizeScreen({ onNavigate, onGenerate, userPlan = 'freemium' }: CustomizeScreenProps) {
  const [summarize, setSummarize] = useState(true);
  const [language, setLanguage] = useState('english');
  const [voice, setVoice] = useState('female-1');
  const [background, setBackground] = useState('slime-asmr');
  const [textStyle, setTextStyle] = useState('modern');
  const [reelDuration, setReelDuration] = useState(45); // seconds per reel
  const [estimatedReels, setEstimatedReels] = useState(8);
  const [showPremiumPrompt, setShowPremiumPrompt] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [showCustomVideoInput, setShowCustomVideoInput] = useState(false);
  
  const isPremium = userPlan === 'premium';

  // Mock: Estimate total content duration (in production, this comes from uploaded content analysis)
  const totalContentDuration = 360; // 6 minutes of content

  // Calculate estimated number of reels based on duration
  useEffect(() => {
    const calculated = Math.ceil(totalContentDuration / reelDuration);
    setEstimatedReels(calculated);
  }, [reelDuration, totalContentDuration]);

  const backgroundOptions = [
    { 
      id: 'slime-asmr', 
      label: 'Slime ASMR', 
      thumbnail: 'https://images.unsplash.com/photo-1623706897185-32d543db92cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGltZSUyMGFzbXJ8ZW58MXx8fHwxNjY2OTIyOTM5fDA&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Satisfying slime textures'
    },
    { 
      id: 'food-prep', 
      label: 'Food Prep', 
      thumbnail: 'https://images.unsplash.com/photo-1655890193532-3f51318b23c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcHJlcGFyYXRpb24lMjBjb29raW5nfGVufDF8fHx8MTc2NjkyMjk0MHww&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Calm cooking visuals'
    },
    { 
      id: 'soap-bubbles', 
      label: 'Soap & Bubbles', 
      thumbnail: 'https://images.unsplash.com/photo-1626500564295-7266ad2243e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2FwJTIwYnViYmxlcyUyMHRleHR1cmV8ZW58MXx8fHwxNjY2OTIyOTQwfDA&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Soothing bubble textures'
    },
    { 
      id: 'water-waves', 
      label: 'Water Waves', 
      thumbnail: 'https://images.unsplash.com/photo-1697388931428-289189f6ab28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwd2F0ZXIlMjB3YXZlc3xlbnwxfHx8fDE3NjY5MjI5NDF8MA&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Peaceful water movements'
    },
    { 
      id: 'abstract-flow', 
      label: 'Abstract Flow', 
      thumbnail: 'https://images.unsplash.com/photo-1763615445790-64c644be359b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZmxvd3xlbnwxfHx8fDE3NjY5MjI5NDF8MA&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Modern gradient visuals'
    },
    { 
      id: 'minimal-nature', 
      label: 'Minimal Nature', 
      thumbnail: 'https://images.unsplash.com/photo-1514185542902-bbfeac2fa9a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBtaW5pbWFsJTIwY2FsbXxlbnwxfHx8fDE3NjY5MjI5NDF8MA&ixlib=rb-4.1.0&q=80&w=400',
      type: 'preset',
      description: 'Clean nature scenes'
    },
  ];

  const handleAIVideoClick = () => {
    setShowPremiumPrompt(true);
    setTimeout(() => setShowPremiumPrompt(false), 4000);
  };

  const handlePremiumFeatureClick = () => {
    setShowPremiumPrompt(true);
    setTimeout(() => setShowPremiumPrompt(false), 4000);
  };

  const handleGenerate = () => {
    onGenerate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 px-4 py-4 flex items-center justify-between z-20">
        <button onClick={() => onNavigate('upload')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X className="h-6 w-6 text-primary" />
        </button>
        <h1 className="text-primary">Customize Your Focs</h1>
        <div className="w-10" />
      </div>

      <div className="px-6 py-8 max-w-3xl mx-auto pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Progress Indicator */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-accent rounded-full" />
            <div className="flex-1 h-1.5 bg-accent rounded-full" />
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full" />
          </div>

          {/* Step Header */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent/20"
            >
              <Sparkles className="h-8 w-8 text-white" />
            </motion.div>
            <h2 className="text-2xl mb-2 text-primary">Fine-tune Your Experience</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Choose background visuals, reel duration, and AI settings
            </p>
          </div>

          {/* Background Visuals Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-lg">Background Visuals</Label>
                <p className="text-sm text-muted-foreground mt-1">Choose calming ASMR-style backgrounds</p>
              </div>
            </div>

            {/* Preset Video Library */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {backgroundOptions.map((bg, index) => (
                <motion.button
                  key={bg.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setBackground(bg.id)}
                  className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${
                    background === bg.id
                      ? 'ring-4 ring-accent shadow-lg shadow-accent/30 scale-105'
                      : 'hover:scale-105 hover:shadow-lg'
                  }`}
                >
                  <div className="aspect-[4/5] relative">
                    <ImageWithFallback
                      src={bg.thumbnail}
                      alt={bg.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Play Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="h-6 w-6 text-white" fill="white" />
                      </div>
                    </div>

                    {/* Selected Indicator */}
                    {background === bg.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-lg"
                      >
                        <span className="text-white text-lg">✓</span>
                      </motion.div>
                    )}

                    {/* Label */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white text-sm font-medium">{bg.label}</p>
                      <p className="text-white/80 text-xs">{bg.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Upload Own Video Option (Premium Feature) */}
            {isPremium ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 border-2 border-purple-500/30 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <UploadIcon className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-primary font-semibold">Custom Background Video</h3>
                      <Crown className="h-4 w-4 text-purple-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">Add your own video link</p>
                  </div>
                </div>
                {showCustomVideoInput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <Input
                      type="url"
                      placeholder="Paste video URL (YouTube, Vimeo, etc.)"
                      value={customVideoUrl}
                      onChange={(e) => setCustomVideoUrl(e.target.value)}
                      className="h-12 bg-white border-2 border-purple-200 focus:border-purple-500 rounded-xl"
                    />
                    <Button
                      onClick={() => {
                        if (customVideoUrl) {
                          setBackground('custom');
                          setShowCustomVideoInput(false);
                        }
                      }}
                      className="w-full h-10 bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg"
                    >
                      Apply Custom Video
                    </Button>
                  </motion.div>
                )}
                {!showCustomVideoInput && (
                  <Button
                    onClick={() => setShowCustomVideoInput(true)}
                    variant="outline"
                    className="w-full h-12 border-2 border-purple-300 hover:border-purple-500 hover:bg-purple-50 transition-all rounded-xl"
                  >
                    <UploadIcon className="h-5 w-5 mr-2" />
                    Add Video Link
                  </Button>
                )}
              </motion.div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePremiumFeatureClick}
                className="w-full bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 border-2 border-purple-500/30 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <UploadIcon className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-primary font-semibold">Custom Background Video</h3>
                      <Crown className="h-4 w-4 text-purple-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">Add your own video link • Premium</p>
                  </div>
                </div>
              </motion.button>
            )}
          </div>

          {/* Reel Duration & Count Controls */}
          <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <Label className="text-base">Reel Duration</Label>
                  <p className="text-sm text-muted-foreground mt-1">How long should each Foc be?</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold text-accent">{reelDuration}s</div>
                  <p className="text-xs text-muted-foreground">per reel</p>
                </div>
              </div>
              <Slider
                value={[reelDuration]}
                onValueChange={(value) => setReelDuration(value[0])}
                min={15}
                max={90}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>15s (Quick)</span>
                <span>90s (Detailed)</span>
              </div>
            </div>

            {/* Estimated Reel Count */}
            <motion.div
              key={estimatedReels}
              initial={{ scale: 0.95, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl p-5 border border-accent/20"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Info className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="text-primary font-semibold mb-1">Estimated Output</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Based on your content and selected duration:
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-accent">{estimatedReels}</span>
                    <span className="text-muted-foreground">Focs will be generated</span>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    Total learning time: ~{Math.floor(totalContentDuration / 60)} minutes
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* AI Summarization */}
          <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-3xl p-6 border border-accent/10">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <Label htmlFor="summarize" className="text-base">AI Auto-Summarize</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Extract only the key concepts and skip filler content
                </p>
              </div>
              <Switch
                id="summarize"
                checked={summarize}
                onCheckedChange={setSummarize}
                className="data-[state=checked]:bg-accent"
              />
            </div>
            {summarize && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 text-sm text-accent bg-accent/10 rounded-xl p-4 flex items-start gap-2"
              >
                <span className="text-lg">✓</span>
                <span>AI will identify main concepts and create focused, distraction-free content</span>
              </motion.div>
            )}
          </div>

          {/* Advanced Settings */}
          <div className="space-y-4">
            <h3 className="text-primary font-semibold">Advanced Settings</h3>
            
            {/* Language Selection */}
            <div className="space-y-3">
              <Label className="text-sm">Language</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="h-12 bg-white border-2 border-gray-200 hover:border-accent/50 transition-colors rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">🇺🇸 English</SelectItem>
                  <SelectItem value="spanish">🇪🇸 Spanish</SelectItem>
                  <SelectItem value="french">🇫🇷 French</SelectItem>
                  <SelectItem value="german">🇩🇪 German</SelectItem>
                  <SelectItem value="mandarin">🇨🇳 Mandarin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Voice Selection */}
            <div className="space-y-3">
              <Label className="text-sm">AI Voiceover</Label>
              <Select value={voice} onValueChange={setVoice}>
                <SelectTrigger className="h-12 bg-white border-2 border-gray-200 hover:border-accent/50 transition-colors rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="female-1">👩 Female Voice 1 (Warm & Clear)</SelectItem>
                  <SelectItem value="female-2">👩 Female Voice 2 (Professional)</SelectItem>
                  <SelectItem value="male-1">👨 Male Voice 1 (Deep & Calm)</SelectItem>
                  <SelectItem value="male-2">👨 Male Voice 2 (Friendly)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Text Style */}
            <div className="space-y-3">
              <Label className="text-sm">Text Style</Label>
              <Select value={textStyle} onValueChange={setTextStyle}>
                <SelectTrigger className="h-12 bg-white border-2 border-gray-200 hover:border-accent/50 transition-colors rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">✨ Modern & Bold</SelectItem>
                  <SelectItem value="minimal">⚡ Minimal & Clean</SelectItem>
                  <SelectItem value="playful">🎨 Playful & Colorful</SelectItem>
                  <SelectItem value="professional">💼 Professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Generate Button - Premium Design */}
          <div className="pt-6 space-y-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={handleGenerate}
                className="w-full h-16 bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_100%] hover:bg-[position:100%_0] text-white shadow-xl shadow-accent/30 hover:shadow-2xl hover:shadow-accent/40 transition-all duration-500 rounded-2xl relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                <Sparkles className="h-6 w-6 mr-3 relative z-10" />
                <span className="text-lg font-semibold relative z-10">Generate My Focs</span>
              </Button>
            </motion.div>
            
            <div className="text-center space-y-1">
              <p className="text-sm text-muted-foreground">
                ⏱️ Generation takes 30-60 seconds
              </p>
              <p className="text-xs text-muted-foreground">
                You'll be notified when your {estimatedReels} Focs are ready
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Premium Prompt Overlay */}
      <AnimatePresence>
        {showPremiumPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowPremiumPrompt(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/30">
                  <Crown className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl text-primary mb-3">AI Video Generation</h3>
                <p className="text-muted-foreground mb-6">
                  Create custom background videos with AI - available with Gold subscription
                </p>
                <div className="space-y-3">
                  <Button
                    onClick={() => {
                      setShowPremiumPrompt(false);
                      onNavigate('subscriptions');
                    }}
                    className="w-full h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg transition-all rounded-xl"
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Gold
                  </Button>
                  <Button
                    onClick={() => setShowPremiumPrompt(false)}
                    variant="outline"
                    className="w-full h-12 rounded-xl"
                  >
                    Maybe Later
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}