import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { create } from "zustand";
import { createSelectors } from "./utils";

type UserStore = {
  email: string | null;
  token: string | null;
  refreshToken: string | null;
};

type UserStoreActions = {
  setUser: (user: UserStore) => void;
  logout: () => void;
};

export const userStore = create<UserStore & UserStoreActions>()(
  devtools(
    persist(
      (set) => ({
        email: "",
        token: "",
        refreshToken: "",
        setUser: (user) => set(user),
        logout: () => set({ email: "", token: "", refreshToken: "" }),
      }),
      {
        name: "vh-cms",
        storage: createJSONStorage(() => sessionStorage),
      }
    )
  )
);

export const useUserStore = createSelectors(userStore);
