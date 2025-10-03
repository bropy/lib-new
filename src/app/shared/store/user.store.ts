import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

interface UserState {
  user: User | null;
  setUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (updates: Partial<Pick<User, 'name' | 'email'>>) => void;
  clearUser: () => void;
  isLoggedIn: () => boolean;
}

// Generate a random user ID
const generateUserId = (): string => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,

      setUser: userData => {
        const user: User = {
          id: generateUserId(),
          name: userData.name,
          email: userData.email,
          createdAt: new Date(),
        };
        set({ user });
      },

      updateUser: updates => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: {
              ...currentUser,
              ...updates,
            },
          });
        }
      },

      clearUser: () => {
        set({ user: null });
      },

      isLoggedIn: () => {
        return get().user !== null;
      },
    }),
    {
      name: 'user-storage',
      partialize: state => ({ user: state.user }),
    }
  )
);
