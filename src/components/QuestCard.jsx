import React from 'react';
import { Lock, Check, Coins, Zap } from 'lucide-react';

const QuestCard = ({ quest, onComplete }) => {
  const getVariant = () => {
    if (quest.completed) return 'completed';
    if (quest.locked) return 'locked';
    return 'active';
  };

  const variant = getVariant();

  const variantClasses = {
    locked: 'bg-surface border-border opacity-60',
    active: 'quest-card-active cursor-pointer hover:shadow-glow',
    completed: 'bg-surface border-success/30 bg-success/5'
  };

  const handleClick = () => {
    if (variant === 'active' && !quest.completed) {
      onComplete(quest.id);
    }
  };

  return (
    <div
      className={`rounded-lg p-4 border transition-all duration-200 ${variantClasses[variant]}`}
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-sm">{quest.title}</h3>
            {variant === 'locked' && <Lock size={14} className="text-textMuted" />}
            {variant === 'completed' && <Check size={14} className="text-success" />}
          </div>
          <p className="text-xs text-textMuted line-clamp-2">{quest.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1">
            <Zap size={12} className="text-accent" />
            <span className="text-accent font-semibold">+{quest.xpReward} XP</span>
          </div>
          <div className="flex items-center space-x-1">
            <Coins size={12} className="text-primary" />
            <span className="text-primary font-semibold">+{quest.vTokenReward} $V</span>
          </div>
        </div>

        {variant === 'active' && (
          <button className="px-3 py-1 bg-primary text-white rounded text-xs font-medium hover:bg-primaryDark transition-colors">
            Complete
          </button>
        )}

        {variant === 'completed' && (
          <span className="text-xs text-success font-medium">Completed</span>
        )}

        {variant === 'locked' && (
          <span className="text-xs text-textMuted">Locked</span>
        )}
      </div>

      {quest.requirements && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="text-xs text-textMuted">
            <span className="font-medium">Requirements:</span>
            <ul className="mt-1 space-y-1">
              {quest.requirements.map((req, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${req.completed ? 'bg-success' : 'bg-textMuted'}`}></div>
                  <span className={req.completed ? 'line-through' : ''}>{req.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestCard;