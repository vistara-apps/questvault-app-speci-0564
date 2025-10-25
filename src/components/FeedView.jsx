import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share, ExternalLink, Coins } from 'lucide-react';
import ActivityFeed from './ActivityFeed';
import { useFeedStore } from '../store/feedStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

const FeedView = () => {
  const { activities, coSignProject, tipCreator } = useFeedStore();
  const { createSession } = usePaymentContext();
  const [tippingProject, setTippingProject] = useState(null);

  const handleCoSign = (activityId) => {
    coSignProject(activityId);
  };

  const handleTip = async (creatorId, amount) => {
    try {
      setTippingProject(creatorId);
      await createSession(); // Process payment
      tipCreator(creatorId, amount);
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setTippingProject(null);
    }
  };

  return (
    <div className="h-full flex flex-col p-4 sm:p-6">
      <div className="mb-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold mb-2"
        >
          Social Deploy Feed
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base text-textMuted"
        >
          See what's shipping right now. Discover, collaborate, and support fellow builders.
        </motion.p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <ActivityFeed
            activities={activities}
            onCoSign={handleCoSign}
            onTip={handleTip}
            tippingProject={tippingProject}
            variant="expanded"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default FeedView;