import { create } from 'zustand';

const generateMockActivities = () => {
  const users = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank'];
  const projects = ['Token Swap', 'NFT Marketplace', 'DAO Voter', 'Yield Farm', 'Game Arena'];
  const templates = ['DeFi Template', 'NFT Template', 'Social Template', 'Gaming Template'];
  const activities = [];
  
  for (let i = 0; i < 20; i++) {
    const user = users[Math.floor(Math.random() * users.length)];
    const project = projects[Math.floor(Math.random() * projects.length)];
    const template = templates[Math.floor(Math.random() * templates.length)];
    const types = ['deploy', 'remix', 'quest', 'tip'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    activities.push({
      id: `activity-${i}`,
      type,
      userId: `user-${i}`,
      userName: user,
      projectName: project,
      templateName: template,
      questName: 'Deploy First App',
      description: `Built with love and deployed to Base. Check it out!`,
      projectUrl: `https://base-sepolia.blockscout.com/address/0x${Math.random().toString(16).substr(2, 40)}`,
      timestamp: Date.now() - (Math.random() * 86400000 * 7), // Random time in last 7 days
      coSignCount: Math.floor(Math.random() * 50),
      commentCount: Math.floor(Math.random() * 20),
      coSigned: Math.random() > 0.7,
      amount: [5, 10, 25][Math.floor(Math.random() * 3)]
    });
  }
  
  return activities.sort((a, b) => b.timestamp - a.timestamp);
};

export const useFeedStore = create((set, get) => ({
  activities: generateMockActivities(),
  
  coSignProject: (activityId) => {
    set(state => ({
      activities: state.activities.map(activity =>
        activity.id === activityId
          ? {
              ...activity,
              coSigned: !activity.coSigned,
              coSignCount: activity.coSigned 
                ? activity.coSignCount - 1 
                : activity.coSignCount + 1
            }
          : activity
      )
    }));
  },
  
  tipCreator: (creatorId, amount) => {
    // Add tip activity to feed
    const newActivity = {
      id: `tip-${Date.now()}`,
      type: 'tip',
      userId: 'current-user',
      userName: 'You',
      recipientName: 'Creator',
      amount,
      timestamp: Date.now(),
      coSignCount: 0,
      commentCount: 0,
      coSigned: false
    };
    
    set(state => ({
      activities: [newActivity, ...state.activities]
    }));
  },
  
  addActivity: (activity) => {
    set(state => ({
      activities: [activity, ...state.activities]
    }));
  }
}));