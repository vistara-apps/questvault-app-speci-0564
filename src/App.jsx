import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FrameShell from './components/FrameShell';
import Navigation from './components/Navigation';
import DeployView from './components/DeployView';
import VaultView from './components/VaultView';
import QuestView from './components/QuestView';
import FeedView from './components/FeedView';
import ProfileView from './components/ProfileView';
import { useUserStore } from './store/userStore';
import { useQuestStore } from './store/questStore';
import WelcomeQuest from './components/WelcomeQuest';

function App() {
  const [activeView, setActiveView] = useState('deploy');
  const { user, initializeUser } = useUserStore();
  const { initializeQuests } = useQuestStore();

  useEffect(() => {
    initializeUser();
    initializeQuests();
  }, [initializeUser, initializeQuests]);

  const renderView = () => {
    switch (activeView) {
      case 'deploy':
        return <DeployView />;
      case 'vault':
        return <VaultView />;
      case 'quests':
        return <QuestView />;
      case 'feed':
        return <FeedView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DeployView />;
    }
  };

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-primary rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <FrameShell>
          <div className="h-full flex flex-col">
            <Navigation activeView={activeView} onViewChange={setActiveView} />
            
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  {renderView()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FrameShell>
      </div>

      {!user?.hasCompletedWelcome && <WelcomeQuest />}
    </div>
  );
}

export default App;