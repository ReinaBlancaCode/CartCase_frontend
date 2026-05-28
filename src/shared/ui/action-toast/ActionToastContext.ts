import { createContext } from 'react';

export interface ActionToastContextValue {
  show: boolean;
  open: () => void;
  close: () => void;
}

export const ActionToastContext = createContext<ActionToastContextValue | null>(null);
