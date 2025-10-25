import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Lock, Check, Star, Zap } from 'lucide-react';
import QuestCard from './QuestCard';
import XPBar from './XPBar';
import { useQuestStore } from '../store/questStore';
import { useUserStore } from '../store/userStore';

const QuestView = () => {
  const { quests, completeQuest } = useQuestStore();
  const { user, updateUser } = useUserStore();

  const questCategories = [
    { id: 'onboarding', label: 'Onboarding', icon: Star, color: 'accent' },
    { id: 'builder', label: 'Builder', icon: Zap, color: 'primary' },
    { id: 'contributor', label: 'Contributor', icon: Trophy, color: 'warning' }
  ];

  const handleCompleteQuest = (questId) => {
    const quest = quests.find(q => q.id === questId);
    if (!quest) return;

    const completed = completeQuest(questId);
    if (completed) {
      updateUser(currentUser => ({
        ...currentUser,
        totalXP: currentUser.totalXP + quest.xpReward,
        vTokenBalance: currentUser.vTokenBalance + quest.vTokenReward
      }));
    }
  };

  const getQuestsByCategory = (categoryId) => {
    return quests.filter(quest => quest.category === categoryId);
  };

  return (
    <div className="h-full flex flex-col p-4 sm:p-6">
      <div className="mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold mb-2"
        >
          Quest Board
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base text-textMuted mb-4"
        >
          Complete quests to earn XP and $V tokens. Level up to unlock exclusive rewards.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <XPBar currentXP={user?.totalXP || 0} level={user?.level || 1} />
        </motion.div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        {questCategories.map((category, categoryIndex) => {
          const categoryQuests = getQuestsByCategory(category.id);
          const Icon = category.icon;
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (categoryIndex + 3) }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Icon size={20} className={`text-${category.color}`} />
                <h2 className="text-lg font-semibold">{category.label} Quests</h2>
                <span className="text-sm text-textMuted">
                  ({categoryQuests.filter(q => q.completed).length}/{categoryQuests.length})
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryQuests.map((quest, questIndex) => (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * questIndex }}
                  >
                    <QuestCard
                      quest={quest}
                      onComplete={handleCompleteQuest}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestView;