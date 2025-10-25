import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, Code, Package, Star } from 'lucide-react';
import XPBar from './XPBar';
import { useUserStore } from '../store/userStore';

const ProfileView = () => {
  const { user } = useUserStore();

  const stats = [
    { label: 'Projects Deployed', value: user?.projectsDeployed || 0, icon: Code, color: 'primary' },
    { label: 'Templates Created', value: user?.templatesCreated || 0, icon: Package, color: 'accent' },
    { label: 'Total Revenue', value: `${user?.totalRevenue || 0} $V`, icon: TrendingUp, color: 'success' },
    { label: 'Community Rating', value: user?.rating || '4.8', icon: Star, color: 'warning' }
  ];

  const badges = [
    { id: 'first-deploy', name: 'First Deploy', description: 'Deployed your first app', earned: true },
    { id: 'template-master', name: 'Template Master', description: 'Created 5 templates', earned: user?.templatesCreated >= 5 },
    { id: 'early-access', name: 'Early Access', description: 'Top 100 builder', earned: user?.earlyAccess },
    { id: 'community-favorite', name: 'Community Favorite', description: 'Received 100 co-signs', earned: false }
  ];

  return (
    <div className="h-full flex flex-col p-4 sm:p-6">
      <div className="mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold mb-2"
        >
          Your Profile
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base text-textMuted"
        >
          Track your progress, achievements, and builder journey.
        </motion.p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <XPBar currentXP={user?.totalXP || 0} level={user?.level || 1} />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold mb-4">Builder Stats</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-surface rounded-lg border border-border p-4 text-center">
                  <Icon size={20} className={`text-${stat.color} mx-auto mb-2`} />
                  <div className="text-lg font-bold">{stat.value}</div>
                  <div className="text-xs text-textMuted">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold mb-4">Achievement Badges</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <div
                key={badge.id}
                className={`bg-surface rounded-lg border p-4 ${
                  badge.earned 
                    ? 'border-primary/30 bg-primary/5' 
                    : 'border-border opacity-60'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    badge.earned ? 'bg-primary/20' : 'bg-border'
                  }`}>
                    <Award size={20} className={badge.earned ? 'text-primary' : 'text-textMuted'} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold text-sm ${
                      badge.earned ? 'text-text' : 'text-textMuted'
                    }`}>
                      {badge.name}
                    </h3>
                    <p className="text-xs text-textMuted">{badge.description}</p>
                    {badge.earned && (
                      <span className="inline-block mt-2 px-2 py-1 bg-success/10 text-success rounded text-xs font-medium">
                        Earned
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="bg-surface rounded-lg border border-border p-4">
            <div className="text-center text-textMuted py-8">
              <Code size={32} className="mx-auto mb-2 opacity-50" />
              <div className="text-sm">Deploy your first app to see activity here</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileView;