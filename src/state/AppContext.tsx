import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { AppState } from '../types';
import { AppAction, createInitialState, gameReducer } from './gameReducer';

const STORAGE_KEY = 'zero-to-builder-state-v1';

function loadPersistedState(): AppState {
  const base = createInitialState();
  if (typeof window === 'undefined') return base;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...base,
      ...parsed,
      projectDraft: {
        ...base.projectDraft,
        ...(parsed.projectDraft ?? {}),
      },
      readmeDraft: {
        ...base.readmeDraft,
        ...(parsed.readmeDraft ?? {}),
      },
      lastRewardBanner: null,
    };
  } catch {
    return base;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadPersistedState);

  useEffect(() => {
    try {
      const toSave: AppState = {
        ...state,
        lastRewardBanner: null,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors in restricted browser modes
    }
  }, [state]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppProvider');
  }
  return ctx;
}
