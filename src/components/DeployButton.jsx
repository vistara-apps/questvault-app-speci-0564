import React, { useState } from 'react';
import { Rocket, Check, ExternalLink } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useUserStore } from '../store/userStore';
import { useQuestStore } from '../store/questStore';

const DeployButton = ({ code, appName, onSuccess }) => {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployResult, setDeployResult] = useState(null);
  const { createSession } = usePaymentContext();
  const { updateUser } = useUserStore();
  const { completeQuest } = useQuestStore();

  const handleDeploy = async () => {
    setIsDeploying(true);
    
    try {
      // Simulate deployment process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock deploy result
      const result = {
        contractAddress: '0x' + Math.random().toString(16).substr(2, 40),
        txHash: '0x' + Math.random().toString(16).substr(2, 64),
        deployUrl: `https://base-sepolia.blockscout.com/address/0x${Math.random().toString(16).substr(2, 40)}`,
        frameUrl: `https://frames.questvault.app/${appName.toLowerCase().replace(/\s+/g, '-')}`
      };
      
      setDeployResult(result);
      
      // Complete welcome quest if first deploy
      const questCompleted = completeQuest('welcome-quest');
      if (questCompleted) {
        updateUser(user => ({
          ...user,
          hasCompletedWelcome: true,
          totalXP: user.totalXP + 50,
          vTokenBalance: user.vTokenBalance + 5
        }));
      }
      
      onSuccess?.(result.deployUrl);
    } catch (error) {
      console.error('Deployment failed:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  if (deployResult) {
    return (
      <div className="bg-surface rounded-lg p-4 border border-success/20">
        <div className="flex items-center space-x-2 mb-3">
          <Check size={16} className="text-success" />
          <span className="text-sm font-semibold text-success">Deployment Successful!</span>
        </div>
        
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-textMuted">Contract:</span>
            <span className="font-mono">{deployResult.contractAddress.slice(0, 10)}...</span>
          </div>
          <div className="flex justify-between">
            <span className="text-textMuted">Transaction:</span>
            <span className="font-mono">{deployResult.txHash.slice(0, 10)}...</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <a
            href={deployResult.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-3 py-2 bg-primary text-white rounded-md text-xs font-medium text-center hover:bg-primaryDark transition-colors flex items-center justify-center space-x-1"
          >
            <ExternalLink size={12} />
            <span>View on Blockscout</span>
          </a>
          <a
            href={deployResult.frameUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-3 py-2 border border-border text-text rounded-md text-xs font-medium text-center hover:bg-surfaceHover transition-colors flex items-center justify-center space-x-1"
          >
            <ExternalLink size={12} />
            <span>Try Live App</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleDeploy}
      disabled={isDeploying}
      className="w-full deploy-button px-6 py-3 rounded-lg text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
    >
      {isDeploying ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          <span>Deploying to Base Testnet...</span>
        </>
      ) : (
        <>
          <Rocket size={18} />
          <span>Deploy to Testnet</span>
        </>
      )}
    </button>
  );
};

export default DeployButton;