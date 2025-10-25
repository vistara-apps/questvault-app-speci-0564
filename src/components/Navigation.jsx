import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Code, Package, Trophy, Activity, User } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const Navigation = ({ activeView, onViewChange }) => {
  const { user } = useUserStore();

  const navItems = [
    { id: 'deploy', label: 'Deploy', icon: Code },
    { id: 'vault', label: 'Vault', icon: Package },
    { id: 'quests', label: 'Quests', icon: Trophy },
    { id: 'feed', label: 'Feed', icon: Activity },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="border-b border-border px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 sm:space-x-2">
          <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            QuestVault
          </div>
          {user && (
            <div className="hidden sm:flex items-center space-x-4 ml-6">
              <div className="text-sm text-textMuted">
                <span className="text-accent font-semibold">{user.totalXP}</span> XP
              </div>
              <div className="text-sm text-textMuted">
                <span className="text-primary font-semibold">{user.vTokenBalance}</span> $V
              </div>
              <div className="text-sm text-textMuted">
                Level <span className="text-text font-semibold">{user.level}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex space-x-1 sm:space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`p-2 sm:px-3 sm:py-2 rounded-md transition-all duration-200 flex items-center space-x-1 sm:space-x-2 ${
                    isActive
                      ? 'bg-primary text-white shadow-glow'
                      : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
          
          <div className="scale-75 sm:scale-100">
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;