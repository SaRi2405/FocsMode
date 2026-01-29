import { Home, Library, Plus, User, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'upload', icon: Plus, label: 'Create' },
    { id: 'messages', icon: MessageCircle, label: 'Chats' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="w-full bg-white/80 backdrop-blur-2xl border-t border-border">
        <div className="max-w-2xl mx-auto px-4 pb-safe-area-bottom pb-6 pt-2">
          <div className="flex items-center justify-center">
            <div className="flex items-center justify-between w-full max-w-md">
              {navItems.map((item) => {
                const isActive = currentScreen === item.id;

                return (
                  <motion.button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    whileTap={{ scale: 0.92 }}
                    className="flex flex-col items-center gap-1.5 py-1.5 px-2 transition-all relative min-w-[64px]"
                  >
                    <motion.div 
                      className={`w-12 h-12 rounded-[18px] flex items-center justify-center transition-all duration-300 ${
                        isActive ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-transparent'
                      }`}
                      animate={{
                        scale: isActive ? 1 : 1
                      }}
                    >
                      <item.icon
                        className={`h-5 w-5 transition-all duration-300 ${
                          isActive ? 'text-white' : 'text-muted-foreground'
                        }`}
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                    </motion.div>
                    <motion.span
                      animate={{
                        opacity: isActive ? 1 : 0.6,
                        scale: isActive ? 1 : 0.95
                      }}
                      transition={{ duration: 0.2 }}
                      className={`text-[11px] font-medium tracking-wide ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}