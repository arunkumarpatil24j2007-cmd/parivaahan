import { useState, useEffect } from 'react';

export function useLocalStep(serviceId: string, initialDocs: string[]) {
  const storageKey = `parivahan_docs_${serviceId}`;

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkedDocs));
    } catch {
      // ignore storage errors
    }
  }, [storageKey, checkedDocs]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs(prev => ({
      ...prev,
      [doc]: !prev[doc]
    }));
  };

  const resetDocs = () => {
    setCheckedDocs({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const readyCount = initialDocs.filter(d => !!checkedDocs[d]).length;
  const totalCount = initialDocs.length;
  const isAllReady = totalCount > 0 && readyCount === totalCount;

  return {
    checkedDocs,
    toggleDoc,
    resetDocs,
    readyCount,
    totalCount,
    isAllReady
  };
}
