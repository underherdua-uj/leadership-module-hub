import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { modules as defaultModules } from '../modules';
import { LeadershipModule } from '../types/leadership';
import { toast } from 'sonner';

interface LeadershipContextType {
  modules: Record<number, LeadershipModule>;
  updateModule: (id: number, updatedModule: LeadershipModule) => void;
  resetToDefault: () => void;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
}

const LeadershipContext = createContext<LeadershipContextType | undefined>(undefined);

const STORAGE_KEY = 'leadership_modules_data';

export const LeadershipProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [modules, setModules] = useState<Record<number, LeadershipModule>>(defaultModules);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Basic validation: check if it's an object and has some keys
        if (typeof parsedData === 'object' && Object.keys(parsedData).length > 0) {
          setModules(parsedData);
        }
      } catch (error) {
        console.error('Failed to parse leadership data from localStorage', error);
      }
    }
  }, []);

  const updateModule = (id: number, updatedModule: LeadershipModule) => {
    const newModules = { ...modules, [id]: updatedModule };
    setModules(newModules);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newModules));
    toast.success(`Module "${updatedModule.title}" updated successfully!`);
  };

  const resetToDefault = () => {
    setModules(defaultModules);
    localStorage.removeItem(STORAGE_KEY);
    toast.info('All content has been reset to default values.');
  };

  return (
    <LeadershipContext.Provider value={{ modules, updateModule, resetToDefault, isAdminMode, setIsAdminMode }}>
      {children}
    </LeadershipContext.Provider>
  );
};

export const useLeadership = () => {
  const context = useContext(LeadershipContext);
  if (!context) {
    throw new Error('useLeadership must be used within a LeadershipProvider');
  }
  return context;
};