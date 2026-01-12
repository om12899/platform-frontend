import { MenuType } from "@/types/types";
import { MenuValues } from "@/utils/constants";
import { create } from "zustand";
import { createSelectors } from "./utils";
import { devtools } from "zustand/middleware";

type AppStore = {
  isSidebarOpen: boolean;
  isSubMenuOpen: {
    [key in MenuType]: boolean;
  };
};

type AppStoreActions = {
  openSidebar: () => void;
  closeSidebar: () => void;
  openSubMenu: (menu: MenuType) => void;
  openAllSubMenus: () => void;
  closeSubMenu: (menu: MenuType) => void;
  closeAllSubMenus: () => void;
  toggleSidebar: () => void;
  toggleSubMenu: (menu: MenuType) => void;
};

export const appStore = create<AppStore & AppStoreActions>()(
  devtools((set) => ({
    isSidebarOpen: true,
    isSubMenuOpen: MenuValues.reduce(
      (acc, menu) => ({ ...acc, [menu]: false }),
      {}
    ) as AppStore["isSubMenuOpen"],
    openSidebar: () => set({ isSidebarOpen: true }),
    closeSidebar: () => set({ isSidebarOpen: false }),
    openSubMenu: (menu) =>
      set({
        isSubMenuOpen: MenuValues.reduce(
          (acc, m) => ({ ...acc, [m]: m === menu }),
          {}
        ) as AppStore["isSubMenuOpen"],
      }),
    openAllSubMenus: () =>
      set({
        isSubMenuOpen: MenuValues.reduce(
          (acc, m) => ({ ...acc, [m]: true }),
          {}
        ) as AppStore["isSubMenuOpen"],
      }),
    closeSubMenu: (menu) =>
      set({
        isSubMenuOpen: MenuValues.reduce(
          (acc, m) => ({ ...acc, [m]: m !== menu }),
          {}
        ) as AppStore["isSubMenuOpen"],
      }),
    closeAllSubMenus: () =>
      set({
        isSubMenuOpen: MenuValues.reduce(
          (acc, m) => ({ ...acc, [m]: false }),
          {}
        ) as AppStore["isSubMenuOpen"],
      }),
    toggleSidebar: () =>
      set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    toggleSubMenu: (menu) =>
      set((state) => ({
        isSubMenuOpen: MenuValues.reduce(
          (acc, m) => ({
            ...acc,
            [m]: m === menu ? !state.isSubMenuOpen[m] : state.isSubMenuOpen[m],
          }),
          {}
        ) as AppStore["isSubMenuOpen"],
      })),
  }))
);

export const useAppStore = createSelectors(appStore);
