import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  modalOpen: string | null;
  toastMessage: string | null;
  setSidebarOpen: (open: boolean) => void;
  setModalOpen: (id: string | null) => void;
  setToastMessage: (message: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  modalOpen: null,
  toastMessage: null,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setModalOpen: (id) => set({ modalOpen: id }),
  setToastMessage: (message) => set({ toastMessage: message }),
}));
