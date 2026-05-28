import { useState } from 'react';
import { ActionToastContext } from './ActionToastContext';

interface ActionToastProviderProps {
  children: React.ReactNode;
}

export const ActionToastProvider = ({ children }: ActionToastProviderProps) => {
  const [showToast, setShowToast] = useState<boolean>(false);

  const open = () => setShowToast(true);
  const close = () => setShowToast(false);

  return (
    <ActionToastContext.Provider value={{ show: showToast, open, close }}>
      {children}
    </ActionToastContext.Provider>
  );
};
