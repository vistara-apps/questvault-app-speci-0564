import { create } from 'zustand';

const initialQuests = [
  {
    id: 'welcome-quest',
    title: 'Deploy Your First App',
    description: 'Create and deploy your first crypto app to Base testnet',
    category: 'onboarding',
    xpReward: 50,
    vTokenReward: 5,
    requirements: [
      { description: 'Generate code with AI', completed: false },
      { description: 'Deploy to Base testnet', completed: false }
    ],
    completed: false,
    locked: false,
    isActive: true
  },
  {
    id: 'wallet-connection',
    title: 'Connect Your Wallet',
    description: 'Link your wallet to enable transactions and rewards',
    category: 'onboarding',
    xpReward: 25,
    vTokenReward: 2,
    requirements: [
      { description: 'Connect wallet via MiniKit', completed: false }
    ],
    completed: false,
    locked: false,
    isActive: true
  },
  {
    id: 'first-remix',
    title: 'Remix a Template',
    description: 'Clone and customize an existing template from the Vault',
    category: 'builder',
    xpReward: 100,
    vTokenReward: 10,
    requirements: [
      { description: 'Browse template vault', completed: false },
      { description: 'Remix a template', completed: false },
      { description: 'Deploy remixed app', completed: false }
    ],
    completed: false,
    locked: true,
    isActive: false
  },
  {
    id: 'nft-mint',
    title: 'Mint Your First NFT',
    description: 'Create and mint an NFT using your deployed contract',
    category: 'builder',
    xpReward: 150,
    vTokenReward: 15,
    requirements: [
      { description: 'Deploy NFT contract', completed: false },
      { description: 'Mint first NFT', completed: false }
    ],
    completed: false,
    locked: true,
    isActive: false
  },
  {
    id: 'publish-template',
    title: 'Publish Your First Template',
    description: 'Share your creation with the community and start earning revenue',
    category: 'contributor',
    xpReward: 500,
    vTokenReward: 50,
    requirements: [
      { description: 'Create original app', completed: false },
      { description: 'Publish to template vault', completed: false },
      { description: 'Get first remix', completed: false }
    ],
    completed: false,
    locked: true,
    isActive: false
  }
];

export const useQuestStore = create((set, get) => ({
  quests: [],
  completedQuests: [],
  
  initializeQuests: () => {
    set({ quests: initialQuests });
  },
  
  completeQuest: (questId) => {
    const quests = get().quests;
    const quest = quests.find(q => q.id === questId);
    
    if (!quest || quest.completed || quest.locked) {
      return false;
    }
    
    // Mark quest as completed
    const updatedQuests = quests.map(q => 
      q.id === questId ? { ...q, completed: true, isActive: false } : q
    );
    
    // Unlock next quests if needed
    if (questId === 'welcome-quest') {
      updatedQuests.forEach(q => {
        if (q.id === 'first-remix') {
          q.locked = false;
          q.isActive = true;
        }
      });
    }
    
    set({ 
      quests: updatedQuests,
      completedQuests: [...get().completedQuests, questId]
    });
    
    return true;
  },
  
  unlockQuest: (questId) => {
    set(state => ({
      quests: state.quests.map(quest =>
        quest.id === questId 
          ? { ...quest, locked: false, isActive: true }
          : quest
      )
    }));
  }
}));