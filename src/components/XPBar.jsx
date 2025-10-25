import React from 'react';

const XPBar = ({ currentXP, level, variant = 'inline' }) => {
  const xpToNextLevel = level * 200; // 200 XP per level
  const xpProgress = currentXP % xpToNextLevel;
  const progressPercentage = (xpProgress / xpToNextLevel) * 100;

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-2">
        <div className="text-accent font-semibold text-sm">{currentXP} XP</div>
        <div className="text-textMuted text-xs">Level {level}</div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-semibold">Level {level}</span>
          <span className="text-xs text-textMuted">
            {xpProgress}/{xpToNextLevel} XP
          </span>
        </div>
        <div className="text-xs text-textMuted">
          {Math.floor((xpToNextLevel - xpProgress))} XP to next level
        </div>
      </div>
      
      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default XPBar;