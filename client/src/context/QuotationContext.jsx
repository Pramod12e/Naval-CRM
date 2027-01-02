import { createContext, useContext, useState } from 'react';

const QuotationContext = createContext(null);

export function QuotationProvider({ children }) {
  const [quotations, setQuotations] = useState([]);

  const addQuotation = (quotation) => {
    const newQuotation = {
      ...quotation,
      id: `quotation-${Date.now()}`,
      number: `QT-${new Date().getFullYear()}-${String(quotations.length + 1).padStart(3, '0')}`,
    };
    setQuotations((current) => [...current, newQuotation]);
    return newQuotation;
  };

  const getQuotationById = (id) => quotations.find((item) => item.id === id);

  const updateQuotation = (id, updates) => {
    setQuotations((current) => current.map((item) => item.id === id ? { ...item, ...updates } : item));
  };

  const archiveQuotation = (id) => {
    setQuotations((current) => current.filter((item) => item.id !== id));
  };

  return <QuotationContext.Provider value={{ quotations, addQuotation, getQuotationById, updateQuotation, archiveQuotation }}>{children}</QuotationContext.Provider>;
}

export function useQuotations() {
  const context = useContext(QuotationContext);
  if (!context) throw new Error('useQuotations must be used inside QuotationProvider');
  return context;
}
