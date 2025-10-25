import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, Zap, Coins } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const WelcomeQuest = () => {
  const { updateUser } = useUserStore();

  const handleStart = () => {
    updateUser(user => ({ ...user, hasSeenWelcome: true }));
  };

  const handleClose = () => {
    updateUser(user => ({ ...user, hasSeenWelcome: true }));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-surface rounded-lg border border-primary/30 p-6 max-w-md w-full shadow-glow"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Rocket size={24} className="text-primary" />
              <h2 className="text-xl font-bold">Welcome to QuestVault!</h2>
            </div>
            <button
              onClick={handleClose}
              className="text-textMuted hover:text-text transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-textMuted mb-6">
            Start your builder journey with your first quest. Deploy an app and earn your first rewards!
          </p>

          <div className="bg-bg rounded-lg p-4 mb-6 border border-border">
            <h3 className="font-semibold mb-3 flex items-center space-x-2">
              <span>🎯</span>
              <span>Welcome Quest</span>
            </h3>
            <p className="text-sm text-textMuted mb-3">
              Deploy your first app to the Base testnet
            </p>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Zap size={14} className="text-accent" />
                  <span className="text-accent font-semibold">+50 XP</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Coins size={14} className="text-primary" />
                  <span className="text-primary font-semibold">+5 $V</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleStart}
              className="flex-1 deploy-button px-4 py-2 rounded-lg text-white font-semibold"
            >
              Start Quest
            </button>
            <button
              onClick={handleClose}
              className="px-4 py-2 border border-border text-textMuted rounded-lg hover:bg-surfaceHover transition-colors"
            >
              Skip
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WelcomeQuest;