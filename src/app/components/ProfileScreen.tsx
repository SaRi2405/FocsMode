import { Settings, TrendingUp, Clock, Award, Target, BookOpen, Pencil, Play } from 'lucide-react';
import { Progress } from './ui/progress';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface ProfileScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userPlan?: 'freemium' | 'premium';
  minutesUsed?: number;
}

export function ProfileScreen({ onNavigate, userPlan = 'freemium', minutesUsed = 0 }: ProfileScreenProps) {
  const isPremium = userPlan === 'premium';
  
  const stats = [
    { icon: BookOpen, label: 'Focs Watched', value: '342', color: '#FF6B6B' },
    { icon: Clock, label: 'Learning Time', value: '12h 45m', color: '#4ECDC4' },
    { icon: TrendingUp, label: 'Streak', value: '7 days', color: '#95E1D3' },
    { icon: Target, label: 'Topics Learned', value: '18', color: '#F38181' }
  ];

  const weeklyMinutesRemaining = isPremium ? 120 : Math.max(0, 60 - minutesUsed);

  const weeklyActivity = [
    { day: 'Mon', minutes: 45, label: 'M' },
    { day: 'Tue', minutes: 60, label: 'T' },
    { day: 'Wed', minutes: 30, label: 'W' },
    { day: 'Thu', minutes: 75, label: 'T' },
    { day: 'Fri', minutes: 90, label: 'F' },
    { day: 'Sat', minutes: 120, label: 'S' },
    { day: 'Sun', minutes: 55, label: 'S' }
  ];

  const achievements = [
    { id: 1, icon: '🔥', title: '7-Day Streak', unlocked: true },
    { id: 2, icon: '⭐', title: '100 Focs', unlocked: true },
    { id: 3, icon: '🎯', title: 'Early Learner', unlocked: true },
    { id: 4, icon: '💎', title: '10 Hours', unlocked: true },
    { id: 5, icon: '🏆', title: '1000 Focs', unlocked: false },
    { id: 6, icon: '🚀', title: 'Speed Learner', unlocked: false }
  ];

  const topicsProgress = [
    { topic: 'Mathematics', progress: 85, color: '#FF6B6B' },
    { topic: 'Biology', progress: 62, color: '#4ECDC4' },
    { topic: 'Physics', progress: 73, color: '#95E1D3' },
    { topic: 'History', progress: 91, color: '#F38181' }
  ];

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('Sarah Johnson');
  const [email, setEmail] = useState('sarah.j@email.com');
  const [avatar, setAvatar] = useState('👩‍🎓');

  const handleSaveProfile = () => {
    setEditMode(false);
    // In production, save to backend
  };

  const avatarOptions = ['👩‍🎓', '👨‍🎓', '👩', '👨', '😊', '🧑', '👤', '🎯', '📚', '✨'];

  // User's created Reels
  const myReels = [
    { id: '1', thumbnail: '📐', title: 'Pythagorean Theorem', views: 342, duration: '0:45' },
    { id: '2', thumbnail: '🧬', title: 'DNA Structure', views: 215, duration: '0:52' },
    { id: '3', thumbnail: '⚡', title: 'Newton\'s Laws', views: 189, duration: '0:38' },
    { id: '4', thumbnail: '🌍', title: 'World War II', views: 428, duration: '1:15' },
    { id: '5', thumbnail: '📊', title: 'Statistics Basics', views: 156, duration: '0:48' },
    { id: '6', thumbnail: '🌱', title: 'Photosynthesis', views: 234, duration: '0:55' }
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent to-primary px-6 pt-12 pb-20 rounded-b-3xl">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl text-white">Sarah Johnson</h1>
              {isPremium && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('subscriptions')}
                  className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30"
                >
                  <span className="text-lg">👑</span>
                  <span className="text-xs text-white font-semibold">Premium</span>
                </motion.button>
              )}
            </div>
            <p className="text-white/80">sarah.j@email.com</p>
            {!isPremium && (
              <p className="text-white/70 text-sm mt-2">Freemium Plan</p>
            )}
          </div>
          <button 
            onClick={() => onNavigate('settings')}
            className="p-2 bg-white/20 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <Settings className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Avatar */}
        <div className="flex justify-center relative">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl relative">
            {avatar}
            <motion.button
              onClick={() => setEditMode(true)}
              whileTap={{ scale: 0.9 }}
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
            >
              <Pencil className="h-4 w-4 text-primary" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-12 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <stat.icon className="h-5 w-5" style={{ color: stat.color }} />
              </div>
              <p className="text-2xl text-primary mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-6">
        {/* My Reels Section */}
        <div className="bg-muted/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-primary">My Focs</h2>
            <span className="text-sm text-muted-foreground">{myReels.length} Published</span>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {myReels.map((reel, index) => (
              <motion.button
                key={reel.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onNavigate('feed', { reelId: reel.id })}
                className="relative aspect-[9/16] rounded-xl overflow-hidden group"
              >
                {/* Thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-5xl">{reel.thumbnail}</span>
                </div>

                {/* Play Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                  <Play 
                    className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" 
                    fill="white"
                  />
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
                  {reel.duration}
                </div>

                {/* Views */}
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
                  {reel.views}
                </div>
              </motion.button>
            ))}
          </div>

          {myReels.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-primary mb-2">No Focs Yet</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                Upload your first learning material to create educational Focs
              </p>
              <Button
                onClick={() => onNavigate('upload')}
                className="bg-gradient-to-r from-accent to-primary hover:shadow-lg transition-all rounded-xl"
              >
                Create First Foc
              </Button>
            </div>
          )}
        </div>

        {/* Weekly Activity */}
        <div className="bg-muted/20 rounded-2xl p-6">
          <h2 className="text-primary mb-4">Weekly Activity</h2>
          <div className="flex items-end justify-between gap-2 h-32">
            {weeklyActivity.map((day, index) => {
              const height = (day.minutes / 120) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative" style={{ height: '100px' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="absolute bottom-0 w-full bg-accent rounded-t-lg"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.label}</span>
                </div>
              );
            })}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Total this week: 7h 55m
          </p>
        </div>

        {/* Topics Progress */}
        <div className="bg-muted/20 rounded-2xl p-6">
          <h2 className="text-primary mb-4">Topics Progress</h2>
          <div className="space-y-4">
            {topicsProgress.map((topic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-primary">{topic.topic}</span>
                  <span className="text-sm" style={{ color: topic.color }}>
                    {topic.progress}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${topic.progress}%` }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: topic.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-muted/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-primary">Achievements</h2>
            <span className="text-sm text-muted-foreground">4/6</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-accent/20 to-primary/20'
                    : 'bg-gray-100'
                }`}
              >
                <div className={`text-3xl mb-1 ${!achievement.unlocked && 'opacity-30'}`}>
                  {achievement.icon}
                </div>
                <p className={`text-xs text-center px-1 ${
                  achievement.unlocked ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {achievement.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Daily Goal */}
        <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h3>Daily Goal</h3>
              <p className="text-sm text-white/80">15 minutes per day</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '73%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-white rounded-full"
            />
          </div>
          <p className="text-sm text-white/80 mt-2">11 of 15 minutes completed today</p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {editMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            onClick={() => setEditMode(false)}
          >
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 px-6 py-5 border-b border-gray-100">
                <h2 className="text-xl text-primary">Edit Profile</h2>
                <p className="text-sm text-muted-foreground mt-1">Update your photo and nickname</p>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Avatar Selection */}
                <div className="space-y-3">
                  <Label className="text-sm text-primary">Profile Photo</Label>
                  <div className="grid grid-cols-5 gap-3">
                    {avatarOptions.map((option, index) => (
                      <motion.button
                        key={index}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setAvatar(option)}
                        className={`aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all ${
                          avatar === option
                            ? 'bg-gradient-to-br from-accent to-primary ring-4 ring-accent/30 shadow-lg'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm text-primary">Nickname</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="h-12 bg-gray-50 border-2 border-gray-200 focus:border-accent rounded-xl"
                  />
                </div>

                {/* Info Card */}
                <div className="bg-accent/5 rounded-xl p-4 border border-accent/10">
                  <div className="flex gap-3">
                    <span className="text-xl flex-shrink-0">💡</span>
                    <p className="text-sm text-muted-foreground">
                      Your profile helps personalize your learning experience. Choose an avatar and name that motivates you!
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex gap-3">
                <Button
                  onClick={() => setEditMode(false)}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveProfile}
                  className="flex-1 h-12 bg-gradient-to-r from-accent to-primary hover:shadow-lg transition-all rounded-xl"
                >
                  Save Changes
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}