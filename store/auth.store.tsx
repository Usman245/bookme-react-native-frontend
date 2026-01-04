import { getCurrentUser } from "@/lib/appwrite";
import { User } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;

  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: User | null) => void;
  setLoading: (value: boolean) => void;
  fetchAuthenticatedUser: () => Promise<void>;
};

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      isLoading: true,

      setIsAuthenticated: (value) => set({ isAuthenticated: value }),
      setUser: (user) => set({ user }),
      setLoading: (value) => set({ isLoading: value }),

      fetchAuthenticatedUser: async () => {
        set({ isLoading: true });
        try {
          const user = await getCurrentUser();
          if (user) {
            set({
              isAuthenticated: true,
              user,
            });
          } else {
            set({ isAuthenticated: false, user: null });
          }
        } catch (e) {
          console.log("Error fetching user:", e);
          set({ isAuthenticated: false, user: null });
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "auth-storage", // 🔹 Key name in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
      // 🔹 Optionally exclude volatile data like loading
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);

export default useAuthStore;
