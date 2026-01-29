import { useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { Auth } from './components/Auth';
import { HomeScreen } from './components/HomeScreen';
import { FeedScreen } from './components/FeedScreen';
import { UploadScreen } from './components/UploadScreenNew';
import { CustomizeScreen } from './components/CustomizeScreen';
import { ProcessingScreen } from './components/ProcessingScreen';
import { LibraryScreen } from './components/LibraryScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { SubscriptionsScreen } from './components/SubscriptionsScreen';
import { PaymentMethodsScreen } from './components/PaymentMethodsScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { MessagesScreen } from './components/MessagesScreen';
import { ChatConversationScreen } from './components/ChatConversationScreen';
import { PaywallScreen } from './components/PaywallScreen';
import { PaymentConfirmationScreen } from './components/PaymentConfirmationScreen';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const [currentFlow, setCurrentFlow] = useState<
    'onboarding' | 'auth' | 'app'
  >('onboarding');
  const [currentScreen, setCurrentScreen] = useState<string>('home');
  const [navigationData, setNavigationData] = useState<any>(null);
  const [uploadFlow, setUploadFlow] = useState<
    'none' | 'upload' | 'customize' | 'processing' | 'paywall' | 'payment-confirmation'
  >('none');
  const [successType, setSuccessType] = useState<'subscription' | 'payment' | null>(null);
  const [minutesUsed, setMinutesUsed] = useState<number>(0); // Track minutes used (weekly for freemium)
  const [minutesToGenerate, setMinutesToGenerate] = useState<number>(5); // Minutes to generate
  const [userPlan, setUserPlan] = useState<'freemium' | 'premium'>('freemium'); // User plan

  const handleOnboardingComplete = () => {
    setCurrentFlow('auth');
  };

  const handleAuthComplete = () => {
    setCurrentFlow('app');
    setCurrentScreen('home');
  };

  const handleNavigate = (screen: string, data?: any) => {
    setNavigationData(data || null);
    if (screen === 'upload') {
      setUploadFlow('upload');
      setCurrentScreen('upload');
    } else if (screen === 'feed') {
      setCurrentScreen('feed');
      setUploadFlow('none');
    } else if (screen === 'success-subscription') {
      setSuccessType('subscription');
      setCurrentScreen('success');
    } else if (screen === 'success-payment') {
      setSuccessType('payment');
      setCurrentScreen('success');
    } else {
      setCurrentScreen(screen);
      setUploadFlow('none');
    }
  };

  const handleUploadComplete = () => {
    setUploadFlow('customize');
  };

  const handleGenerateFocs = () => {
    // Check if user has reached the usage limit based on plan
    const weeklyLimit = 60; // 60 minutes per week for freemium
    if (userPlan === 'freemium' && minutesUsed >= weeklyLimit) {
      setUploadFlow('paywall');
    } else {
      setUploadFlow('processing');
    }
  };

  const handleProcessingComplete = () => {
    setUploadFlow('none');
    setCurrentScreen('feed');
    setMinutesUsed(minutesUsed + minutesToGenerate);
  };

  const handleSuccessComplete = () => {
    setSuccessType(null);
    setCurrentScreen('profile');
  };

  const handlePaywallContinue = () => {
    setUploadFlow('payment-confirmation');
  };

  const handlePaywallGoBack = () => {
    setUploadFlow('customize');
  };

  const handlePaymentConfirm = () => {
    // After payment confirmation, proceed to processing
    setUploadFlow('processing');
  };

  const handlePaymentCancel = () => {
    setUploadFlow('customize');
  };

  // Onboarding Flow
  if (currentFlow === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Auth Flow
  if (currentFlow === 'auth') {
    return <Auth onComplete={handleAuthComplete} />;
  }

  // Success Screen
  if (currentScreen === 'success' && successType) {
    return <SuccessScreen type={successType} onComplete={handleSuccessComplete} />;
  }

  // Main App Flow
  return (
    <div className="relative min-h-screen bg-white">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto relative">
        {/* Upload Flow Screens */}
        {uploadFlow === 'upload' && (
          <UploadScreen
            onNavigate={handleNavigate}
            onUploadComplete={handleUploadComplete}
            minutesUsed={minutesUsed}
          />
        )}

        {uploadFlow === 'customize' && (
          <CustomizeScreen
            onNavigate={handleNavigate}
            onGenerate={handleGenerateFocs}
            userPlan={userPlan}
          />
        )}

        {uploadFlow === 'processing' && (
          <ProcessingScreen onComplete={handleProcessingComplete} />
        )}

        {uploadFlow === 'paywall' && (
          <PaywallScreen
            minutesUsed={minutesUsed}
            onContinue={handlePaywallContinue}
            onGoBack={handlePaywallGoBack}
          />
        )}

        {uploadFlow === 'payment-confirmation' && (
          <PaymentConfirmationScreen
            minutesToGenerate={minutesToGenerate}
            onConfirm={handlePaymentConfirm}
            onCancel={handlePaymentCancel}
          />
        )}

        {/* Main App Screens */}
        {uploadFlow === 'none' && (
          <>
            {currentScreen === 'home' && (
              <HomeScreen onNavigate={handleNavigate} userPlan={userPlan} />
            )}

            {currentScreen === 'feed' && (
              <FeedScreen onNavigate={handleNavigate} userPlan={userPlan} />
            )}

            {currentScreen === 'library' && (
              <LibraryScreen onNavigate={handleNavigate} />
            )}

            {currentScreen === 'profile' && (
              <ProfileScreen onNavigate={handleNavigate} userPlan={userPlan} minutesUsed={minutesUsed} />
            )}

            {currentScreen === 'settings' && (
              <SettingsScreen onNavigate={handleNavigate} />
            )}

            {currentScreen === 'subscriptions' && (
              <SubscriptionsScreen onNavigate={handleNavigate} userPlan={userPlan} />
            )}

            {currentScreen === 'payment-methods' && (
              <PaymentMethodsScreen onNavigate={handleNavigate} />
            )}

            {currentScreen === 'messages' && (
              <MessagesScreen onNavigate={handleNavigate} userPlan={userPlan} />
            )}

            {currentScreen === 'chat-conversation' && navigationData && (
              <ChatConversationScreen 
                onNavigate={handleNavigate}
                userId={navigationData.userId}
                userName={navigationData.userName}
                userAvatar={navigationData.userAvatar}
              />
            )}

            {/* Bottom Navigation - Hide on Feed Screen and secondary screens */}
            {!['feed', 'settings', 'subscriptions', 'payment-methods', 'chat-conversation'].includes(currentScreen) && (
              <BottomNav
                currentScreen={currentScreen}
                onNavigate={handleNavigate}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}