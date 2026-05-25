import { useContext } from 'react';
import { ActionToastContext } from './ActionToastContext';

export const useActionToast = () => {
  const context = useContext(ActionToastContext);
  if (context === null) {
    return { show: false, close: () => {}, open: () => {} };
  }

  return { show: context.show, close: context.close, open: context.open };
};
