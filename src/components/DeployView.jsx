import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Rocket, Code2, ArrowRight } from 'lucide-react';
import DeployButton from './DeployButton';
import { useAI } from '../hooks/useAI';
import { useUserStore } from '../store/userStore';

const DeployView = () => {
  const [appIdea, setAppIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState(null);
  const { generateCode } = useAI();
  const { user } = useUserStore();

  const handleGenerate = async () => {
    if (!appIdea.trim()) return;
    
    setIsGenerating(true);
    try {
      const result = await generateCode(appIdea);
      setGeneratedCode(result);
    } catch (error) {
      console.error('Code generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const exampleIdeas = [
    "Token-gated group chat for NFT holders",
    "DAO voting with gasless signatures", 
    "NFT marketplace with royalty splits",
    "DeFi yield farming dashboard"
  ];

  return (
    <div className="h-full flex flex-col p-4 sm:p-6">
      <div className="text-center mb-6 sm:mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-4"
        >
          Deploy Your First Live App
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-lg text-textMuted max-w-2xl mx-auto"
        >
          Describe your crypto app idea in natural language. Our AI will generate code and deploy it to Base testnet in under 60 seconds.
        </motion.p>
      </div>

      <div className="flex-1 max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 sm:space-y-6"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25"></div>
            <div className="relative">
              <textarea
                value={appIdea}
                onChange={(e) => setAppIdea(e.target.value)}
                placeholder="Describe your app idea... (e.g., 'A token-gated group chat for NFT holders with tipping features')"
                className="w-full h-24 sm:h-32 px-4 py-3 bg-surface rounded-lg border border-border text-text placeholder-textMuted resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isGenerating}
              />
              <div className="absolute bottom-3 right-3 text-xs text-textMuted">
                {appIdea.length}/500
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-textMuted">Try:</span>
            {exampleIdeas.map((idea, index) => (
              <button
                key={index}
                onClick={() => setAppIdea(idea)}
                className="text-xs px-2 py-1 bg-surfaceHover rounded-md text-accent hover:bg-surface transition-colors"
                disabled={isGenerating}
              >
                {idea}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleGenerate}
              disabled={!appIdea.trim() || isGenerating}
              className="flex-1 deploy-button px-6 py-3 rounded-lg text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Generating Code...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Generate Code</span>
                </>
              )}
            </button>
          </div>

          {generatedCode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-surface rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-2 mb-3">
                  <Code2 size={16} className="text-accent" />
                  <span className="text-sm font-semibold">Generated Smart Contract</span>
                </div>
                <pre className="text-xs text-textMuted overflow-x-auto bg-bg rounded p-3 border">
                  <code>{generatedCode.contract}</code>
                </pre>
              </div>

              <DeployButton
                code={generatedCode}
                appName={generatedCode.name}
                onSuccess={(deployUrl) => {
                  console.log('Deployed to:', deployUrl);
                }}
              />
            </motion.div>
          )}

          {!user?.hasCompletedWelcome && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20"
            >
              <div className="flex items-start space-x-3">
                <Rocket size={20} className="text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-sm mb-1">Welcome Quest Available!</h3>
                  <p className="text-xs text-textMuted mb-2">
                    Deploy your first app to earn 50 XP and 5 $V tokens. This will unlock the quest system and start your journey.
                  </p>
                  <div className="flex items-center text-xs text-accent">
                    <span>Complete to unlock more features</span>
                    <ArrowRight size={12} className="ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DeployView;