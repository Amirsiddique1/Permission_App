import { create } from 'zustand';

export type Screen = 'home' | 'explore' | 'profile';

export interface LogEntry {
  id: string;
  command: string;
  params: any;
  status: 'executed' | 'rejected' | 'pending';
  reason?: string;
  timestamp: string;
}

export interface PendingAlert {
  title: string;
  message: string;
}

interface AppState {
  currentScreen: Screen;
  exploreFilter: string;
  exploreSort: string;
  preferences: { darkMode: boolean; notifications: boolean };
  flyoutOpen: boolean;
  activityLog: LogEntry[];
  pendingAlert: PendingAlert | null;
  setCurrentScreen: (screen: Screen) => void;
  setExploreFilter: (filter: string) => void;
  setExploreSort: (sort: string) => void;
  setPreference: (key: 'darkMode' | 'notifications', value: boolean) => void;
  setFlyoutOpen: (open: boolean) => void;
  addLogEntry: (entry: LogEntry) => void;
  setPendingAlert: (alert: PendingAlert | null) => void;
}

export const useAppStore = create<AppState>(set => ({
  currentScreen: 'home',
  exploreFilter: 'all',
  exploreSort: 'popular',
  preferences: { darkMode: false, notifications: true },
  flyoutOpen: false,
  activityLog: [],
  pendingAlert: null,
  setCurrentScreen: screen => set({ currentScreen: screen }),
  setExploreFilter: filter => set({ exploreFilter: filter }),
  setExploreSort: sort => set({ exploreSort: sort }),
  setPreference: (key, value) =>
    set(state => ({ preferences: { ...state.preferences, [key]: value } })),
  setFlyoutOpen: open => set({ flyoutOpen: open }),
  addLogEntry: entry =>
    set(state => ({ activityLog: [entry, ...state.activityLog] })),
  setPendingAlert: alert => set({ pendingAlert: alert }),
}));