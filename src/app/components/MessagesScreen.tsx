import { useState } from 'react';
import { Search, Lock, Crown } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface MessagesScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userPlan?: 'freemium' | 'premium';
}

interface Conversation {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

export function MessagesScreen({ onNavigate, userPlan = 'freemium' }: MessagesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const isPremium = userPlan === 'premium';

  // Only regular user-to-user conversations
  const conversations: Conversation[] = [
    {
      id: '1',
      user: {
        id: 'user-1',
        name: 'Alex Morgan',
        avatar: '👨‍🎓'
      },
      lastMessage: 'Thanks for sharing that Biology Foc!',
      timestamp: '10m',
      unread: true
    },
    {
      id: '2',
      user: {
        id: 'user-2',
        name: 'Emma Wilson',
        avatar: '👩‍🎓'
      },
      lastMessage: 'Did you finish the physics assignment?',
      timestamp: '1h',
      unread: true
    },
    {
      id: '3',
      user: {
        id: 'user-3',
        name: 'Jordan Lee',
        avatar: '🧑‍🎓'
      },
      lastMessage: 'Let me know if you want to study together',
      timestamp: '3h',
      unread: false
    },
    {
      id: '4',
      user: {
        id: 'user-4',
        name: 'Sam Chen',
        avatar: '👨'
      },
      lastMessage: 'Great explanation in your math Foc',
      timestamp: '5h',
      unread: false
    },
    {
      id: '5',
      user: {
        id: 'user-5',
        name: 'Taylor Kim',
        avatar: '👩'
      },
      lastMessage: 'See you at the study session!',
      timestamp: '1d',
      unread: false
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConversationClick = (conversation: Conversation) => {
    if (!isPremium) {
      // Show premium prompt instead of opening conversation
      return;
    }
    
    // Open the conversation view
    onNavigate('chat-conversation', {
      userId: conversation.user.id,
      userName: conversation.user.name,
      userAvatar: conversation.user.avatar
    });
  };

  // If freemium user, show locked state
  if (!isPremium) {
    return (
      <div className="min-h-screen bg-background pb-24">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border px-6 pt-10 pb-5 z-10">
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-[28px] font-semibold text-primary tracking-tight">Chats</h1>
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Premium</span>
            </div>
          </div>
        </div>

        {/* Locked State */}
        <div className="px-6 py-16 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
          >
            {/* Lock Icon */}
            <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-[28px] flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Lock className="h-12 w-12 text-purple-500" />
            </div>

            {/* Title */}
            <h2 className="text-2xl text-primary font-semibold mb-3">Chat with Friends</h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto leading-relaxed">
              Connect with other learners, share knowledge, and discuss topics together with Premium
            </p>

            {/* Features */}
            <div className="bg-white rounded-2xl p-6 mb-8 max-w-md mx-auto border border-gray-200 text-left">
              <h3 className="text-primary font-semibold mb-4 flex items-center gap-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                Premium Features
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">💬</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Unlimited messaging with friends</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">🎥</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Share Focs and playlists</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">👥</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Form study groups</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">📚</span>
                  </div>
                  <span className="text-sm text-muted-foreground">Real-time learning discussions</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <Button
              onClick={() => onNavigate('subscriptions')}
              className="h-14 px-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/30 transition-all rounded-2xl text-lg font-semibold"
            >
              <Crown className="h-5 w-5 mr-2" />
              Upgrade to Premium
            </Button>

            <p className="text-xs text-muted-foreground mt-4">
              Just $15/month • Cancel anytime
            </p>
          </motion.div>

          {/* Preview Conversations (Blurred) */}
          <div className="mt-12 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white z-10 pointer-events-none" />
            <div className="opacity-30 blur-sm pointer-events-none">
              {conversations.slice(0, 3).map((conversation, index) => (
                <div
                  key={conversation.id}
                  className="px-6 py-4 flex items-center gap-3.5 border-b border-border/50"
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl">
                    {conversation.user.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[15px] text-primary font-semibold">{conversation.user.name}</h3>
                    <p className="text-sm text-muted-foreground">{conversation.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Premium users see full chat functionality
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border px-6 pt-10 pb-5 z-10">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-[28px] font-semibold text-primary tracking-tight">Chats</h1>
          <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 px-3 py-1.5 rounded-full border border-yellow-400/30">
            <Crown className="h-4 w-4 text-yellow-600" />
            <span className="text-xs font-medium text-yellow-700">Premium</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search messages"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 bg-muted/50 border-border/50 rounded-[16px] text-[15px] placeholder:text-muted-foreground/60 focus:bg-muted/70 transition-colors"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div>
        {filteredConversations.length === 0 ? (
          <div className="text-center py-24 px-6">
            <div className="w-20 h-20 bg-muted rounded-[24px] flex items-center justify-center mx-auto mb-5">
              <span className="text-4xl">💬</span>
            </div>
            <h3 className="text-primary text-[17px] font-medium mb-2">No messages</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              {searchQuery
                ? 'No conversations found'
                : 'Start chatting with other learners'}
            </p>
          </div>
        ) : (
          filteredConversations.map((conversation, index) => (
            <motion.button
              key={conversation.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03, duration: 0.3 }}
              whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleConversationClick(conversation)}
              className="w-full px-6 py-4 flex items-center gap-3.5 transition-colors text-left border-b border-border/50 last:border-0"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-xl">
                  {conversation.user.avatar}
                </div>
                {conversation.unread && (
                  <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-accent rounded-full border-2 border-white" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2 mb-0.5">
                  <h3 className={`text-[15px] truncate ${
                    conversation.unread ? 'font-semibold text-primary' : 'text-primary'
                  }`}>
                    {conversation.user.name}
                  </h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {conversation.timestamp}
                  </span>
                </div>
                <p className={`text-sm truncate ${
                  conversation.unread
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}>
                  {conversation.lastMessage}
                </p>
              </div>
            </motion.button>
          ))
        )}
      </div>

      {/* Empty State (when no conversations at all) */}
      {conversations.length === 0 && (
        <div className="px-6 py-16 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">💬</span>
          </div>
          <h3 className="text-xl text-primary mb-2">Start Chatting</h3>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            Connect with other learners. Share ideas, ask questions, and learn together.
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-5 max-w-sm mx-auto text-left">
            <p className="text-sm text-muted-foreground mb-3">
              <span className="font-medium text-primary">Tip:</span> Find interesting profiles from the community feed and start a conversation
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
