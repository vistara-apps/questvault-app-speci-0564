import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      
      initializeUser: () => {
        const existingUser = get().user;
        if (!existingUser) {
          set({
            user: {
              fid: 'user-' + Math.random().toString(36).substr(2, 9),
              walletAddress: null,
              totalXP: 0,
              vTokenBalance: 0,
              level: 1,
              badges: [],
              hasCompletedWelcome: false,
              hasSeenWelcome: false,
              projectsDeployed: 0,
              templatesCreated: 0,
              totalRevenue: 0,
              rating: 4.8,
              earlyAccess: false,
              createdAt: Date.now()
            }
          });
        }
      },
      
      updateUser: (updater) => {
        const currentUser = get().user;
        if (currentUser) {
          const newUser = typeof updater === 'function' ? updater(currentUser) : updater;
          // Calculate level based on XP
          const level = Math.floor(newUser.totalXP / 200) + 1;
          set({ user: { ...newUser, level } });
        }
      },
      
      connectWallet: (address) => {
        set(state => ({
          user: state.user ? { ...state.user, walletAddress: address } : null
        }));
      },
      
      addBadge: (badge) => {
        set(state => ({
          user: state.user ? {
            ...state.user,
            badges: [...state.user.badges, badge]
          } : null
        }));
      }
    }),
    {
      name: 'questvault-user',
      partialize: (state) => ({ user: state.user })
    }
  )
);