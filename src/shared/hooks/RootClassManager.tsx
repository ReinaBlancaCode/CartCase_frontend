import { useEffect } from "react";
import { useLocation } from "react-router";

export const RootClassManager = () => {
  const location = useLocation();

  useEffect(() => {
    const rootElement = document.getElementById('root');
    const hasEmptyState = rootElement?.children.item(1)?.children.item(0)?.className.includes('basketEmptyList');
    
    if (location.pathname.startsWith('/basket') && !hasEmptyState) {
      rootElement?.classList.add('basketLayout');
    } else {
      rootElement?.classList.remove('basketLayout');
    }

    return () => {
      rootElement?.classList.remove('basketLayout');
    };
  }, [location]);

  return null;
};