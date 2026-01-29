import { motion } from 'motion/react';
import { TrendingUp, Sparkles, Play, Heart, Bookmark, BadgeCheck, Users } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface HomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userPlan?: 'freemium' | 'premium';
}

interface CommunityReel {
  id: string;
  title: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
  };
  thumbnail: string;
  duration: string;
  likes: number;
  topic: string;
  color: string;
}

export function HomeScreen({ onNavigate, userPlan = 'freemium' }: HomeScreenProps) {
  const [likedReels, setLikedReels] = useState<string[]>([]);
  const [savedReels, setSavedReels] = useState<string[]>([]);
  const isPremium = userPlan === 'premium';

  const trendingTopics = [
    { id: 1, name: 'Mathematics', icon: '📐', color: '#FF6B6B', videos: 45 },
    { id: 2, name: 'Biology', icon: '🧬', color: '#4ECDC4', videos: 38 },
    { id: 3, name: 'Physics', icon: '⚡', color: '#95E1D3', videos: 52 },
    { id: 4, name: 'History', icon: '🌍', color: '#F38181', videos: 41 }
  ];

  const communityReels: CommunityReel[] = [
    {
      id: 'c1',
      title: 'English Grammar: Present Perfect Tense',
      creator: {
        id: 'user-1',
        name: 'Sarah Chen',
        avatar: '👩‍🎓'
      },
      thumbnail: '📚',
      duration: '0:58',
      likes: 3420,
      topic: 'English',
      color: '#9B59B6'
    },
    {
      id: 'c2',
      title: 'The French Revolution Explained',
      creator: {
        id: 'user-2',
        name: 'Michael Torres',
        avatar: '👨‍🎓'
      },
      thumbnail: '🏛️',
      duration: '1:15',
      likes: 5210,
      topic: 'History',
      color: '#F38181'
    },
    {
      id: 'c3',
      title: 'How DNA Replication Works',
      creator: {
        id: 'user-3',
        name: 'Alex Johnson',
        avatar: '👨‍🎓'
      },
      thumbnail: '🧬',
      duration: '0:45',
      likes: 1820,
      topic: 'Biology',
      color: '#4ECDC4'
    },
    {
      id: 'c4',
      title: 'Understanding Quantum Physics',
      creator: {
        id: 'user-4',
        name: 'Lisa Wang',
        avatar: '👩‍🎓'
      },
      thumbnail: '⚛️',
      duration: '1:05',
      likes: 4150,
      topic: 'Physics',
      color: '#95E1D3'
    }
  ];

  const recentFocs = [
    {
      id: 1,
      title: 'Pythagorean Theorem',
      topic: 'Mathematics',
      duration: '0:45',
      thumbnail: '📐',
      color: '#FF6B6B'
    },
    {
      id: 2,
      title: 'Cell Division',
      topic: 'Biology',
      duration: '0:52',
      thumbnail: '🧬',
      color: '#4ECDC4'
    },
    {
      id: 3,
      title: 'Newton\'s Laws',
      topic: 'Physics',
      duration: '0:38',
      thumbnail: '⚡',
      color: '#95E1D3'
    }
  ];

  const toggleLike = (reelId: string) => {
    setLikedReels(prev => 
      prev.includes(reelId) ? prev.filter(id => id !== reelId) : [...prev, reelId]
    );
  };

  const toggleSave = (reelId: string) => {
    setSavedReels(prev => 
      prev.includes(reelId) ? prev.filter(id => id !== reelId) : [...prev, reelId]
    );
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent via-accent/95 to-primary px-6 pt-12 pb-10 rounded-b-[32px] shadow-xl shadow-accent/10">
        <div className="mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[32px] font-semibold text-white mb-2 tracking-tight"
          >
            FocsMode
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/85 text-[15px]"
          >
            Learn something new today
          </motion.p>
        </div>
      </div>

      <div className={`px-6 py-8 space-y-10 ${!isPremium ? 'overflow-hidden' : ''}`}>
        {/* Continue Learning */}
        <section>
          <div className="mb-5">
            <h2 className="text-primary text-[22px] font-semibold tracking-tight">Continue Learning</h2>
          </div>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onNavigate('feed')}
            className="w-full bg-gradient-to-br from-accent/5 to-primary/5 rounded-[24px] p-7 text-left border border-accent/15 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-[68px] h-[68px] bg-gradient-to-br from-accent/20 to-accent/10 rounded-[20px] flex items-center justify-center text-[36px] shadow-sm">
                📐
              </div>
              <div className="flex-1">
                <h3 className="text-primary mb-1.5 font-medium text-[17px]">Mathematics Fundamentals</h3>
                <p className="text-sm text-muted-foreground">5 of 12 Focs completed</p>
              </div>
            </div>
            <div className="bg-muted rounded-full h-2.5 overflow-hidden">
              <motion.div 
                className="bg-gradient-to-r from-accent to-primary h-full rounded-full" 
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.button>
        </section>

        {/* Community Learning Feed */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-accent" strokeWidth={2.5} />
              <h2 className="text-primary text-[22px] font-semibold tracking-tight">Discover Knowledge</h2>
            </div>
            <button className="text-sm text-accent font-medium hover:text-accent/80 transition-colors">See All</button>
          </div>
          <p className="text-[15px] text-muted-foreground mb-6 leading-relaxed">
            Educational content from teachers and learners
          </p>
          
          <div className="space-y-5">
            {communityReels.map((reel, index) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-card border border-border rounded-[24px] overflow-hidden hover:border-accent/30 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
              >
                {/* Creator Header */}
                <div className="w-full flex items-center gap-3 p-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-xl">
                    {reel.creator.avatar}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-primary">{reel.creator.name}</p>
                    <p className="text-xs text-muted-foreground">Learner</p>
                  </div>
                </div>

                {/* Content Preview */}
                <button
                  onClick={() => onNavigate('feed', { reelId: reel.id })}
                  className="w-full"
                >
                  <div className="relative aspect-[16/9] bg-gradient-to-br" style={{ background: `linear-gradient(135deg, ${reel.color}40, ${reel.color}20)` }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl">{reel.thumbnail}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-all flex items-center justify-center group">
                      <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        <Play className="h-8 w-8 text-primary ml-1" fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
                      {reel.duration}
                    </div>
                  </div>

                  <div className="p-4 text-left">
                    <h3 className="text-primary font-medium mb-1">{reel.title}</h3>
                    <p className="text-sm text-muted-foreground">{reel.topic}</p>
                  </div>
                </button>

                {/* Interactions */}
                <div className="flex items-center gap-6 px-4 pb-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(reel.id);
                    }}
                    className="flex items-center gap-2 group"
                  >
                    <Heart 
                      className={`h-5 w-5 transition-all ${
                        likedReels.includes(reel.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-400 group-hover:text-red-500'
                      }`}
                    />
                    <span className="text-sm text-muted-foreground">
                      {likedReels.includes(reel.id) ? reel.likes + 1 : reel.likes}
                    </span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(reel.id);
                    }}
                    className="flex items-center gap-2 group"
                  >
                    <Bookmark 
                      className={`h-5 w-5 transition-all ${
                        savedReels.includes(reel.id) 
                          ? 'fill-accent text-accent' 
                          : 'text-gray-400 group-hover:text-accent'
                      }`}
                    />
                    <span className="text-sm text-muted-foreground">
                      {savedReels.includes(reel.id) ? 'Saved' : 'Save'}
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Start New Learning */}
        <section>
          <motion.button
            onClick={() => onNavigate('upload')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-accent via-accent to-primary shadow-xl shadow-accent/30 hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative flex items-center justify-center gap-3">
              <Sparkles className="h-6 w-6 text-white" />
              <span className="text-white text-lg">Upload New Material</span>
            </div>
          </motion.button>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center text-sm text-muted-foreground mt-3"
          >
            Turn any lecture, book, or article into learning Focs
          </motion.p>
        </section>

        {/* Trending Topics */}
        <section>
          <div className="flex items-center gap-2.5 mb-5">
            <TrendingUp className="h-5 w-5 text-accent" strokeWidth={2.5} />
            <h2 className="text-primary text-[22px] font-semibold tracking-tight">Trending Topics</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {trendingTopics.map((topic, index) => (
              <motion.button
                key={topic.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('feed')}
                className="rounded-[20px] p-5 text-left relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                style={{ backgroundColor: `${topic.color}15` }}
              >
                <div className="text-[42px] mb-3">{topic.icon}</div>
                <h3 className="text-primary font-medium mb-1 text-[15px]">{topic.name}</h3>
                <p className="text-sm text-muted-foreground">{topic.videos} Focs</p>
                <div
                  className="absolute top-2 right-2 w-10 h-10 rounded-full opacity-15"
                  style={{ backgroundColor: topic.color }}
                />
              </motion.button>
            ))}
          </div>
        </section>

        {/* Recently Watched */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-primary text-[22px] font-semibold tracking-tight">Recently Watched</h2>
            <button
              onClick={() => onNavigate('library')}
              className="text-sm text-accent font-medium hover:text-accent/80 transition-colors"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentFocs.map((foc, index) => (
              <motion.button
                key={foc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onNavigate('feed')}
                className="w-full bg-card border border-border rounded-[20px] p-4 flex items-center gap-4 hover:border-accent/30 hover:shadow-md hover:shadow-black/5 transition-all duration-300"
              >
                <div
                  className="w-[56px] h-[56px] rounded-[16px] flex items-center justify-center text-[26px] flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: foc.color }}
                >
                  {foc.thumbnail}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-primary mb-1 font-medium text-[15px]">{foc.title}</h3>
                  <p className="text-sm text-muted-foreground">{foc.topic}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm text-muted-foreground">{foc.duration}</span>
                  <div className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center">
                    <Play className="h-4 w-4 text-accent ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Learning Tip */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/8 to-accent/8 rounded-[24px] p-6 border border-primary/10"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-[16px] flex items-center justify-center flex-shrink-0 text-xl">
                💡
              </div>
              <div>
                <h3 className="text-primary mb-2.5 font-medium text-[17px]">Learning Tip of the Day</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  Studies show that learning in short 5-10 minute sessions improves retention by up to 20% compared to hour-long sessions.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}