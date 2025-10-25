import { create } from 'zustand';

const initialTemplates = [
  {
    id: 'nft-marketplace',
    name: 'NFT Marketplace',
    description: 'Complete marketplace for buying, selling, and trading NFTs with royalty splits and auction functionality.',
    category: 'nft',
    difficulty: 'intermediate',
    creatorFid: 'creator-1',
    creatorName: 'AliceBuilder',
    baseCode: 'ipfs://QmNftMarketplace...',
    tags: ['marketplace', 'royalties', 'auctions'],
    remixCount: 47,
    totalRevenueGenerated: 12.3,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 7
  },
  {
    id: 'token-swap',
    name: 'Token Swap Widget',
    description: 'Simple and secure token swapping interface with slippage protection and multi-chain support.',
    category: 'defi',
    difficulty: 'beginner',
    creatorFid: 'creator-2',
    creatorName: 'BobCoder',
    baseCode: 'ipfs://QmTokenSwap...',
    tags: ['swap', 'defi', 'uniswap'],
    remixCount: 73,
    totalRevenueGenerated: 18.9,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'dao-voting',
    name: 'DAO Governance',
    description: 'Comprehensive DAO voting system with proposal creation, gasless voting, and delegation features.',
    category: 'social',
    difficulty: 'advanced',
    creatorFid: 'creator-3',
    creatorName: 'CharlieDAO',
    baseCode: 'ipfs://QmDAOVoting...',
    tags: ['dao', 'governance', 'voting'],
    remixCount: 29,
    totalRevenueGenerated: 8.7,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 12
  },
  {
    id: 'yield-farm',
    name: 'Yield Farming Pool',
    description: 'Automated yield farming strategy with compound interest and multiple pool support.',
    category: 'defi',
    difficulty: 'advanced',
    creatorFid: 'creator-4',
    creatorName: 'DianaDeFi',
    baseCode: 'ipfs://QmYieldFarm...',
    tags: ['yield', 'farming', 'compound'],
    remixCount: 35,
    totalRevenueGenerated: 15.2,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: 'nft-game',
    name: 'NFT Battle Game',
    description: 'Turn-based battle game using NFT characters with stats, leveling, and tournament modes.',
    category: 'gaming',
    difficulty: 'intermediate',
    creatorFid: 'creator-5',
    creatorName: 'EveGamer',
    baseCode: 'ipfs://QmNFTGame...',
    tags: ['game', 'battles', 'tournaments'],
    remixCount: 61,
    totalRevenueGenerated: 22.1,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 1
  },
  {
    id: 'social-tipping',
    name: 'Social Tipping Bot',
    description: 'Farcaster bot for tipping creators with token splits and social proof features.',
    category: 'social',
    difficulty: 'beginner',
    creatorFid: 'creator-6',
    creatorName: 'FrankSocial',
    baseCode: 'ipfs://QmSocialTip...',
    tags: ['tipping', 'social', 'farcaster'],
    remixCount: 89,
    totalRevenueGenerated: 31.5,
    isPublic: true,
    createdAt: Date.now() - 86400000 * 2
  }
];

export const useTemplateStore = create((set, get) => ({
  templates: initialTemplates,
  
  remixTemplate: (templateId) => {
    const templates = get().templates;
    const template = templates.find(t => t.id === templateId);
    
    if (!template) return null;
    
    // Increment remix count
    set({
      templates: templates.map(t =>
        t.id === templateId
          ? { ...t, remixCount: t.remixCount + 1 }
          : t
      )
    });
    
    // Return template data for remixing
    return {
      ...template,
      name: `My ${template.name}`,
      isRemix: true,
      originalTemplateId: templateId
    };
  },
  
  addTemplate: (template) => {
    set(state => ({
      templates: [...state.templates, {
        ...template,
        id: 'template-' + Date.now(),
        createdAt: Date.now(),
        remixCount: 0,
        totalRevenueGenerated: 0,
        isPublic: true
      }]
    }));
  }
}));