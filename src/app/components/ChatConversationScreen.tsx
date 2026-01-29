import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, MoreVertical, Smile, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';

interface ChatConversationScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userId: string;
  userName: string;
  userAvatar: string;
}

interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Date;
}

export function ChatConversationScreen({
  onNavigate,
  userId,
  userName,
  userAvatar
}: ChatConversationScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hey! Did you check out the new Biology Focs?',
      senderId: userId,
      timestamp: new Date(Date.now() - 7200000)
    },
    {
      id: '2',
      text: 'Yes! The DNA structure one was really helpful',
      senderId: 'me',
      timestamp: new Date(Date.now() - 7100000)
    },
    {
      id: '3',
      text: 'Right? I finally understood the double helix concept',
      senderId: userId,
      timestamp: new Date(Date.now() - 7000000)
    },
    {
      id: '4',
      text: 'Same here. Want to study together for the exam?',
      senderId: 'me',
      timestamp: new Date(Date.now() - 6900000)
    },
    {
      id: '5',
      text: 'That would be great! When are you free?',
      senderId: userId,
      timestamp: new Date(Date.now() - 6800000)
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<'clear-me' | 'clear-both' | 'block' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const emojis = ['😊', '👍', '❤️', '😂', '🎉', '👏', '🔥', '💯', '🤔', '😅', '📚', '✨', '🙌', '💡', '🎯'];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      senderId: 'me',
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setInputText(inputText + emoji);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };

  const handleClearChat = (type: 'me' | 'both') => {
    if (type === 'me' || type === 'both') {
      setMessages([]);
    }
    setConfirmDialog(null);
    setShowMenu(false);
  };

  const handleBlockUser = () => {
    // In production, block user and navigate back
    setConfirmDialog(null);
    setShowMenu(false);
    onNavigate('messages');
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'Yesterday';
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border px-4 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3 flex-1">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onNavigate('messages')}
            className="p-2 -ml-2 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-primary" strokeWidth={2.5} />
          </motion.button>
          
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-lg flex-shrink-0">
              {userAvatar}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-[16px] font-semibold text-primary truncate tracking-tight">{userName}</h2>
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 hover:bg-muted rounded-full transition-colors relative"
        >
          <MoreVertical className="h-5 w-5 text-primary" strokeWidth={2.5} />
        </motion.button>

        {/* Menu Dropdown */}
        <AnimatePresence>
          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setShowMenu(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-14 right-4 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-30 min-w-[200px]"
              >
                <button
                  onClick={() => {
                    setShowMenu(false);
                    setConfirmDialog('clear-me');
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-primary hover:bg-gray-50 transition-colors"
                >
                  Clear chat for me
                </button>
                <button
                  onClick={() => {
                    setShowMenu(false);
                    setConfirmDialog('clear-both');
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-primary hover:bg-gray-50 transition-colors border-t border-gray-100"
                >
                  Clear for both users
                </button>
                <button
                  onClick={() => {
                    setShowMenu(false);
                    setConfirmDialog('block');
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                >
                  Block user
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="text-4xl mb-3">👋</div>
            <h3 className="text-primary mb-1">Start the conversation</h3>
            <p className="text-sm text-muted-foreground">
              Send a message to {userName}
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isMe = message.senderId === 'me';
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div
                    className={`px-4 py-2.5 rounded-2xl ${
                      isMe
                        ? 'bg-accent text-white rounded-br-md'
                        : 'bg-gray-100 text-primary rounded-bl-md'
                    }`}
                  >
                    <p className="text-[15px] leading-relaxed">{message.text}</p>
                  </div>
                  <span className="text-xs text-muted-foreground px-1">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-100 bg-white p-4">
        {/* Emoji Picker */}
        <AnimatePresence>
          {showEmojiPicker && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mb-3 bg-gray-50 rounded-2xl p-3 grid grid-cols-8 gap-2"
            >
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleEmojiSelect(emoji)}
                  className="text-2xl hover:scale-125 transition-transform"
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2">
          {/* Emoji Button */}
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className={`p-2.5 rounded-xl transition-colors flex-shrink-0 ${
              showEmojiPicker ? 'bg-accent/10 text-accent' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Smile className="h-5 w-5" />
          </button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                // Auto-resize
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Message..."
              className="min-h-[42px] max-h-[120px] resize-none bg-gray-50 border-gray-200 rounded-xl px-4 py-2.5 text-[15px]"
              rows={1}
            />
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-2.5 rounded-xl transition-all flex-shrink-0 ${
              inputText.trim()
                ? 'bg-accent text-white hover:bg-accent/90'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <AnimatePresence>
        {confirmDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setConfirmDialog(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl"
            >
              <div className="p-6">
                {confirmDialog === 'clear-me' && (
                  <>
                    <h3 className="text-xl text-primary mb-2">Clear chat for you?</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      Messages will be removed from your view. {userName} will still see them.
                    </p>
                  </>
                )}

                {confirmDialog === 'clear-both' && (
                  <>
                    <h3 className="text-xl text-primary mb-2">Clear for everyone?</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      This will permanently delete all messages for both you and {userName}.
                    </p>
                  </>
                )}

                {confirmDialog === 'block' && (
                  <>
                    <h3 className="text-xl text-primary mb-2">Block {userName}?</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      They won't be able to message you or see your profile. You can unblock them later from settings.
                    </p>
                  </>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={() => setConfirmDialog(null)}
                    variant="outline"
                    className="flex-1 h-11 rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      if (confirmDialog === 'clear-me') handleClearChat('me');
                      if (confirmDialog === 'clear-both') handleClearChat('both');
                      if (confirmDialog === 'block') handleBlockUser();
                    }}
                    className={`flex-1 h-11 rounded-xl ${
                      confirmDialog === 'block'
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-primary hover:bg-primary/90'
                    }`}
                  >
                    {confirmDialog === 'block' ? 'Block' : 'Clear'}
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