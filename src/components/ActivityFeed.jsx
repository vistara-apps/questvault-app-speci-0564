import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share, ExternalLink, Coins, Clock, Code, Trophy } from 'lucide-react';

const ActivityFeed = ({ activities, onCoSign, onTip, tippingProject, variant = 'dense' }) => {
  const getActivityIcon = (type) => {
    const icons = {
      deploy: <Code size={16} className="text-primary" />,
      remix: <Share size={16} className="text-accent" />,
      quest: <Trophy size={16} className="text-warning" />,
      tip: <Coins size={16} className="text-success" />
    };
    return icons[type] || <Code size={16} className="text-textMuted" />;
  };

  const getActivityDescription = (activity) => {
    const descriptions = {
      deploy: `deployed ${activity.projectName}`,
      remix: `remixed ${activity.templateName}`,
      quest: `completed ${activity.questName}`,
      tip: `tipped ${activity.amount} $V to ${activity.recipientName}`
    };
    return descriptions[activity.type] || 'performed an action';
  };

  const timeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'now';
  };

  if (variant === 'dense') {
    return (
      <div className="space-y-2">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * index }}
            className="flex items-center space-x-3 p-2 rounded hover:bg-surfaceHover transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm">
                <span className="font-medium">{activity.userName}</span>
                <span className="text-textMuted ml-1">{getActivityDescription(activity)}</span>
              </div>
            </div>
            <div className="text-xs text-textMuted flex items-center space-x-1">
              <Clock size={10} />
              <span>{timeAgo(activity.timestamp)}</span>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * index }}
          className="bg-surface rounded-lg border border-border p-4 hover:border-primary/20 transition-all duration-200"
        >
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-semibold text-sm">{activity.userName}</span>
                  <span className="text-textMuted text-sm ml-2">{getActivityDescription(activity)}</span>
                </div>
                <div className="text-xs text-textMuted flex items-center space-x-1">
                  <Clock size={10} />
                  <span>{timeAgo(activity.timestamp)}</span>
                </div>
              </div>
              
              {activity.description && (
                <p className="text-sm text-textMuted mb-3">{activity.description}</p>
              )}
              
              {activity.projectUrl && (
                <a
                  href={activity.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs text-primary hover:text-primaryDark mb-3"
                >
                  <ExternalLink size={12} />
                  <span>View Project</span>
                </a>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => onCoSign(activity.id)}
                    className={`flex items-center space-x-1 text-xs transition-colors ${
                      activity.coSigned 
                        ? 'text-error' 
                        : 'text-textMuted hover:text-error'
                    }`}
                  >
                    <Heart size={14} fill={activity.coSigned ? 'currentColor' : 'none'} />
                    <span>{activity.coSignCount || 0}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-xs text-textMuted hover:text-text transition-colors">
                    <MessageCircle size={14} />
                    <span>{activity.commentCount || 0}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-xs text-textMuted hover:text-text transition-colors">
                    <Share size={14} />
                    <span>Share</span>
                  </button>
                </div>
                
                {activity.type === 'deploy' && (
                  <div className="flex space-x-2">
                    {[5, 10, 25].map(amount => (
                      <button
                        key={amount}
                        onClick={() => onTip(activity.userId, amount)}
                        disabled={tippingProject === activity.userId}
                        className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium hover:bg-primary/20 transition-colors disabled:opacity-50 flex items-center space-x-1"
                      >
                        <Coins size={10} />
                        <span>{amount} $V</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
      
      {activities.length === 0 && (
        <div className="text-center py-12">
          <div className="text-textMuted mb-2">No recent activity</div>
          <div className="text-sm text-textMuted">Deploy your first app to see activity here</div>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;