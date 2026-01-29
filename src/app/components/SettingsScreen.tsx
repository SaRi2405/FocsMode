import { ArrowLeft, ChevronRight, Moon, Sun, Globe, User, LogOut, Info, Shield, FileText, CreditCard, Crown } from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
}

export function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const settingsSections = [
    {
      title: 'General',
      items: [
        { icon: Sun, label: 'Theme', value: 'Light Mode', action: 'theme' },
        { icon: Globe, label: 'Language', value: 'English', action: 'language' },
        { icon: User, label: 'Edit Account', action: 'edit-account' },
      ]
    },
    {
      title: 'Payments & Billing',
      items: [
        { icon: CreditCard, label: 'Payment Methods', action: 'payment-methods' },
        { icon: Crown, label: 'Manage Subscription', action: 'subscriptions' },
      ]
    },
    {
      title: 'Information',
      items: [
        { icon: Info, label: 'About Us', action: 'about' },
        { icon: Shield, label: 'Privacy Policy', action: 'privacy' },
        { icon: FileText, label: 'Terms & Policies', action: 'terms' },
      ]
    }
  ];

  const handleItemClick = (action: string) => {
    if (action === 'subscriptions') {
      onNavigate('subscriptions');
    } else if (action === 'payment-methods') {
      onNavigate('payment-methods');
    }
    // Other actions would trigger modals or navigation to specific screens
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-4 z-10">
        <button 
          onClick={() => onNavigate('profile')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="h-6 w-6 text-primary" />
        </button>
        <h1 className="text-primary">Settings</h1>
      </div>

      <div className="px-4 py-6 space-y-8">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
          >
            <h2 className="text-sm text-muted-foreground mb-3 px-2">{section.title}</h2>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              {section.items.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => handleItemClick(item.action)}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                    index !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-primary">{item.label}</p>
                    {item.value && (
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    )}
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-4 hover:bg-red-100 transition-colors"
        >
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <LogOut className="h-5 w-5 text-red-600" />
          </div>
          <p className="text-red-600">Log Out</p>
        </motion.button>

        {/* App Version */}
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>Focus Mode v1.0.0</p>
        </div>
      </div>
    </div>
  );
}