import React, { createContext, useContext, useState, useEffect } from 'react';
import { STATES } from '../data/states';
import type { StateItem } from '../data/states';

export type Language = 'en' | 'hi';

export interface CitizenUser {
  id: string;
  name: string;
  mobile: string;
  aadhaarMasked: string;
  isAadhaarLinked: boolean;
  trustedDevice: boolean;
  stateCode: string;
  rtoCode: string;
  rtoName: string;
  email: string;
}

export interface CitizenVehicle {
  id: string;
  regNo: string;
  model: string;
  maker: string;
  vehicleClass: string;
  fuelType: string;
  rcValidUpto: string;
  rcStatus: 'ACTIVE' | 'EXPIRED' | 'PENDING_TRANSFER';
  pucValidUpto: string;
  pucStatus: 'VALID' | 'EXPIRING_SOON' | 'EXPIRED';
  insuranceValidUpto: string;
  insuranceStatus: 'VALID' | 'EXPIRING_SOON' | 'EXPIRED';
  stateCode: string;
  rtoName: string;
}

export interface CitizenLicence {
  id: string;
  dlNumber: string;
  type: 'LEARNER' | 'PERMANENT_SMART_CARD';
  holderName: string;
  cov: string[]; // Classes of vehicle e.g. ["MCWG", "LMV"]
  issueDate: string;
  validUpto: string;
  status: 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED';
  stateCode: string;
  rtoName: string;
}

export interface CitizenChallan {
  id: string;
  challanNo: string;
  vehicleNo: string;
  violationDate: string;
  offense: string;
  location: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'DISPOSED';
}

export interface ApplicationDraft {
  serviceId: string;
  serviceTitle: string;
  savedAt: string;
  formData: Record<string, any>;
  step: number;
}

export interface GrievanceTicket {
  id: string;
  ticketNo: string;
  category: string;
  subject: string;
  details: string;
  applicationNo?: string;
  submittedAt: string;
  status: 'IN_INVESTIGATION' | 'RESOLVED' | 'ESCALATED_TO_RTO';
  slaEstimatedResolution: string;
  updates: Array<{ timestamp: string; message: string; by: string }>;
}

export interface PaymentReconciliation {
  txnId: string;
  appNo: string;
  serviceTitle: string;
  amount: number;
  gateway: string;
  bankRef: string;
  initiatedAt: string;
  status: 'SUCCESS' | 'RECONCILING' | 'HOLD_RETRY';
  receiptUrl?: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  selectedState: string;
  setSelectedState: (stateCode: string) => void;
  selectedStateObj?: StateItem;
  t: (key: string) => string;

  // 1. Frictionless Auth & Trusted Device
  user: CitizenUser | null;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  loginAsCitizen: (userData: Partial<CitizenUser>, trustedDevice: boolean) => void;
  logout: () => void;

  // 7. Low Bandwidth / Rural Mode
  isLowBandwidthMode: boolean;
  toggleLowBandwidthMode: () => void;

  // 5. Consolidated Citizen Transport Assets
  vehicles: CitizenVehicle[];
  licences: CitizenLicence[];
  challans: CitizenChallan[];
  drafts: Record<string, ApplicationDraft>;
  saveDraft: (serviceId: string, serviceTitle: string, formData: Record<string, any>, step: number) => void;
  getDraft: (serviceId: string) => ApplicationDraft | null;
  clearDraft: (serviceId: string) => void;

  // 6. Real Support & In-App Grievances
  grievances: GrievanceTicket[];
  createGrievance: (data: { category: string; subject: string; details: string; applicationNo?: string }) => GrievanceTicket;

  // 2. Real-Time Payment Reconciliation Queue
  payments: PaymentReconciliation[];
  reconcilePayment: (txnId: string) => Promise<PaymentReconciliation>;
}

const DEFAULT_DEMO_VEHICLES: CitizenVehicle[] = [
  {
    id: 'veh-1',
    regNo: 'DL 01 AB 1234',
    model: 'Honda City ZX (Petrol)',
    maker: 'Honda Cars India',
    vehicleClass: 'Motor Car (LMV)',
    fuelType: 'Petrol / BS-VI',
    rcValidUpto: '14 May 2038',
    rcStatus: 'ACTIVE',
    pucValidUpto: '15 Sep 2026',
    pucStatus: 'EXPIRING_SOON',
    insuranceValidUpto: '12 Jan 2027',
    insuranceStatus: 'VALID',
    stateCode: 'DL',
    rtoName: 'DL-01 (Mall Road, North Delhi RTO)'
  },
  {
    id: 'veh-2',
    regNo: 'KA 01 EF 5678',
    model: 'Ather 450X Gen 3',
    maker: 'Ather Energy Ltd',
    vehicleClass: 'Motor Cycle with Gear / EV',
    fuelType: 'Electric',
    rcValidUpto: '22 Aug 2037',
    rcStatus: 'ACTIVE',
    pucValidUpto: 'Exempt (Electric Vehicle)',
    pucStatus: 'VALID',
    insuranceValidUpto: '20 Oct 2026',
    insuranceStatus: 'VALID',
    stateCode: 'KA',
    rtoName: 'KA-01 (Koramangala, Bengaluru Central)'
  }
];

const DEFAULT_DEMO_LICENCES: CitizenLicence[] = [
  {
    id: 'lic-1',
    dlNumber: 'DL-0120200049281',
    type: 'PERMANENT_SMART_CARD',
    holderName: 'VIKRAM SINGH',
    cov: ['MCWG (Motor Cycle with Gear)', 'LMV (Light Motor Vehicle - Car)'],
    issueDate: '10 Feb 2020',
    validUpto: '09 Feb 2040',
    status: 'ACTIVE',
    stateCode: 'DL',
    rtoName: 'DL-01 (Mall Road RTO)'
  }
];

const DEFAULT_DEMO_CHALLANS: CitizenChallan[] = [
  {
    id: 'chl-1',
    challanNo: 'DL928374102934',
    vehicleNo: 'DL 01 AB 1234',
    violationDate: '18 Aug 2026, 11:20 AM',
    offense: 'Exceeding Prescribed Speed Limit (Automatic Sensor Track Camera)',
    location: 'Ring Road near ISBT Kashmere Gate, Delhi',
    amount: 1000,
    status: 'PENDING'
  }
];

const DEFAULT_DEMO_GRIEVANCES: GrievanceTicket[] = [
  {
    id: 'grv-1',
    ticketNo: 'GRV-2026-94812',
    category: 'Payment Status Re-sync',
    subject: 'Treasury payment deducted but receipt pending',
    details: 'Amount ₹200 deducted via SBI NetBanking on 14 Aug 2026 for DL renewal application AP9384729.',
    applicationNo: 'AP9384729',
    submittedAt: '14 Aug 2026, 04:30 PM',
    status: 'RESOLVED',
    slaEstimatedResolution: 'Resolved within 2 hours',
    updates: [
      { timestamp: '14 Aug 2026, 04:30 PM', message: 'Grievance ticket created and assigned to State Treasury Reconciliation Cell.', by: 'Parivahan System' },
      { timestamp: '14 Aug 2026, 05:15 PM', message: 'Bank reconciliation completed. Payment status updated to SUCCESS and receipt generated.', by: 'MoRTH Officer S. Kumar' }
    ]
  }
];

const DEFAULT_DEMO_PAYMENTS: PaymentReconciliation[] = [
  {
    txnId: 'TXN-PARI-9847291',
    appNo: 'AP-DL-2026-99482',
    serviceTitle: 'Application for Renewal of Driving Licence',
    amount: 200,
    gateway: 'Bharat BillPay / SBI ePay',
    bankRef: 'SBI9482910492',
    initiatedAt: '25 Aug 2026, 07:15 PM',
    status: 'SUCCESS'
  }
];

const translations: Record<Language, Record<string, string>> = {
  en: {
    portalName: 'Parivahan Sewa',
    ministryName: 'Ministry of Road Transport & Highways',
    govtIndia: 'Government of India',
    loginRegister: 'Citizen Sign In (Aadhaar / OTP)',
    citizenDashboard: 'My Transport Dashboard',
    navDL: 'Driving Licence',
    navVehicle: 'Vehicle',
    navPermits: 'Permits & Tax',
    navTrack: 'Track / Verify',
    heroHeadline: 'What do you want to do today?',
    heroSubtitle: 'Fast, transparent citizen transport services across all 36 Indian States and Union Territories.',
    searchPlaceholder: 'e.g. renew driving licence, transfer RC, pay challan, DL 01 AB 1234',
    statePromptTitle: 'Select your state to see the right services & local fees',
    statePromptSubtitle: 'RTO procedures, fees, and online contactless availability vary by state.',
    selectState: 'Select State / UT',
    allStates: 'All States / UTs',
    popularServices: 'Most Used Services',
    exploreTasks: 'Explore by Category',
    recentUpdates: 'Official Updates & Circulars',
    updatesDesc: 'Important gazette notifications and transport advisories from MoRTH',
    needHelp: 'Need help?',
    quickTriage: 'Which service do I need?',
    triageDesc: 'Answer 3 quick questions to find the exact service.',
    continueOfficial: 'Continue on official portal →',
    officialDisclaimer: 'You will be taken to the official Government of India portal.',
    selectStateWarning: 'Please select your state to continue with this application.',
    overview: 'Overview',
    eligibilityDocs: 'Eligibility & Documents',
    confirmState: 'Confirm Your State',
    processSteps: 'Step-by-Step Process',
    proceedCTA: 'Proceed to Portal'
  },
  hi: {
    portalName: 'परिवहन सेवा',
    ministryName: 'सड़क परिवहन एवं राजमार्ग मंत्रालय',
    govtIndia: 'भारत सरकार',
    loginRegister: 'नागरिक लॉगिन (आधार / ओटीपी)',
    citizenDashboard: 'मेरा परिवहन डैशबोर्ड',
    navDL: 'ड्राइविंग लाइसेंस',
    navVehicle: 'वाहन सेवाएं',
    navPermits: 'परमिट एवं कर',
    navTrack: 'ट्रैक / सत्यापन',
    heroHeadline: 'आज आप क्या सेवा प्राप्त करना चाहते हैं?',
    heroSubtitle: 'सभी 36 राज्यों और केंद्र शासित प्रदेशों के लिए पारदर्शी और त्वरित नागरिक परिवहन सेवाएं।',
    searchPlaceholder: 'उदा. ड्राइविंग लाइसेंस नवीनीकरण, आरसी ट्रांसफर, चालान भुगतान, DL 01 AB 1234',
    statePromptTitle: 'सटीक सेवाओं और शुल्क के लिए अपना राज्य चुनें',
    statePromptSubtitle: 'आरटीओ नियम, शुल्क और ऑनलाइन सुविधाएं राज्य अनुसार भिन्न होती हैं।',
    selectState: 'राज्य / केंद्र शासित प्रदेश चुनें',
    allStates: 'सभी राज्य / केंद्र शासित प्रदेश',
    popularServices: 'सर्वाधिक उपयोग की जाने वाली सेवाएं',
    exploreTasks: 'श्रेणी अनुसार खोजें',
    recentUpdates: 'आधिकारिक सूचनाएं एवं परिपत्र',
    updatesDesc: 'सड़क परिवहन और राजमार्ग मंत्रालय की महत्वपूर्ण अधिसूचनाएं',
    needHelp: 'सहायता चाहिए?',
    quickTriage: 'मुझे कौन सी सेवा चाहिए?',
    triageDesc: 'सही सेवा खोजने के लिए 3 त्वरित प्रश्नों के उत्तर दें।',
    continueOfficial: 'आधिकारिक पोर्टल पर आगे बढ़ें →',
    officialDisclaimer: 'आपको भारत सरकार के आधिकारिक पोर्टल पर पुनर्निर्देशित किया जाएगा।',
    selectStateWarning: 'आवेदन जारी रखने के लिए कृपया पहले अपना राज्य चुनें।',
    overview: 'विवरण',
    eligibilityDocs: 'पात्रता एवं आवश्यक दस्तावेज',
    confirmState: 'राज्य की पुष्टि करें',
    processSteps: 'चरणबद्ध प्रक्रिया',
    proceedCTA: 'पोर्टल पर आगे बढ़ें'
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('parivahan_lang');
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [selectedState, setSelectedStateState] = useState<string>(() => {
    try {
      return localStorage.getItem('parivahan_state') || 'DL';
    } catch {
      return 'DL';
    }
  });

  // 1. Frictionless Auth & Trusted Device state
  const [user, setUser] = useState<CitizenUser | null>(() => {
    try {
      const saved = localStorage.getItem('parivahan_citizen_user');
      if (saved) return JSON.parse(saved);
      // If trusted device remember flag was on, auto-login demo citizen
      const trusted = localStorage.getItem('parivahan_trusted_device');
      if (trusted === 'true') {
        return {
          id: 'usr-demo-1',
          name: 'VIKRAM SINGH',
          mobile: '+91 98765 43210',
          aadhaarMasked: 'XXXX-XXXX-8921',
          isAadhaarLinked: true,
          trustedDevice: true,
          stateCode: 'DL',
          rtoCode: 'DL-01',
          rtoName: 'Mall Road, North Delhi RTO',
          email: 'vikram.singh@digitalindia.gov.in'
        };
      }
      return null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // 7. Low Bandwidth / Rural Mode state
  const [isLowBandwidthMode, setIsLowBandwidthMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('parivahan_low_bandwidth') === 'true';
    } catch {
      return false;
    }
  });

  // Apply low-bandwidth class to document
  useEffect(() => {
    if (isLowBandwidthMode) {
      document.documentElement.classList.add('low-bandwidth');
    } else {
      document.documentElement.classList.remove('low-bandwidth');
    }
  }, [isLowBandwidthMode]);

  // 5. Consolidated Citizen Transport Assets
  const [vehicles] = useState<CitizenVehicle[]>(DEFAULT_DEMO_VEHICLES);
  const [licences] = useState<CitizenLicence[]>(DEFAULT_DEMO_LICENCES);
  const [challans] = useState<CitizenChallan[]>(DEFAULT_DEMO_CHALLANS);

  // 7. Autosave form drafts in LocalStorage
  const [drafts, setDrafts] = useState<Record<string, ApplicationDraft>>(() => {
    try {
      const saved = localStorage.getItem('parivahan_app_drafts');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // 6. In-App Grievances
  const [grievances, setGrievances] = useState<GrievanceTicket[]>(DEFAULT_DEMO_GRIEVANCES);

  // 2. Real-time Payment reconciliation queue
  const [payments, setPayments] = useState<PaymentReconciliation[]>(DEFAULT_DEMO_PAYMENTS);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('parivahan_lang', lang);
    } catch {
      // ignore
    }
  };

  const setSelectedState = (code: string) => {
    setSelectedStateState(code);
    try {
      if (code) {
        localStorage.setItem('parivahan_state', code);
      } else {
        localStorage.removeItem('parivahan_state');
      }
    } catch {
      // ignore
    }
  };

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const loginAsCitizen = (userData: Partial<CitizenUser>, trustedDevice: boolean) => {
    const fullUser: CitizenUser = {
      id: userData.id || 'usr-citizen-1',
      name: userData.name || 'VIKRAM SINGH',
      mobile: userData.mobile || '+91 98765 43210',
      aadhaarMasked: userData.aadhaarMasked || 'XXXX-XXXX-8921',
      isAadhaarLinked: userData.isAadhaarLinked ?? true,
      trustedDevice,
      stateCode: userData.stateCode || selectedState || 'DL',
      rtoCode: userData.rtoCode || 'DL-01',
      rtoName: userData.rtoName || 'Mall Road, North Delhi RTO',
      email: userData.email || 'vikram.singh@digitalindia.gov.in'
    };
    setUser(fullUser);
    try {
      localStorage.setItem('parivahan_citizen_user', JSON.stringify(fullUser));
      localStorage.setItem('parivahan_trusted_device', trustedDevice ? 'true' : 'false');
    } catch {
      // ignore
    }
    if (fullUser.stateCode) {
      setSelectedState(fullUser.stateCode);
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('parivahan_citizen_user');
      localStorage.removeItem('parivahan_trusted_device');
    } catch {
      // ignore
    }
  };

  const toggleLowBandwidthMode = () => {
    setIsLowBandwidthMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('parivahan_low_bandwidth', next ? 'true' : 'false');
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveDraft = (serviceId: string, serviceTitle: string, formData: Record<string, any>, step: number) => {
    setDrafts((prev) => {
      const updated = {
        ...prev,
        [serviceId]: {
          serviceId,
          serviceTitle,
          savedAt: new Date().toLocaleString(),
          formData,
          step
        }
      };
      try {
        localStorage.setItem('parivahan_app_drafts', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const getDraft = (serviceId: string): ApplicationDraft | null => {
    return drafts[serviceId] || null;
  };

  const clearDraft = (serviceId: string) => {
    setDrafts((prev) => {
      const updated = { ...prev };
      delete updated[serviceId];
      try {
        localStorage.setItem('parivahan_app_drafts', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const createGrievance = (data: { category: string; subject: string; details: string; applicationNo?: string }): GrievanceTicket => {
    const randomId = Math.floor(10000 + Math.random() * 90000);
    const newTicket: GrievanceTicket = {
      id: `grv-${Date.now()}`,
      ticketNo: `GRV-2026-${randomId}`,
      category: data.category,
      subject: data.subject,
      details: data.details,
      applicationNo: data.applicationNo,
      submittedAt: new Date().toLocaleString(),
      status: 'IN_INVESTIGATION',
      slaEstimatedResolution: 'Guaranteed resolution within 2 working hours',
      updates: [
        {
          timestamp: new Date().toLocaleString(),
          message: 'Grievance registered in National Transport Redressal System. Officer assigned.',
          by: 'Sarathi Grievance AI Desk'
        }
      ]
    };
    setGrievances((prev) => [newTicket, ...prev]);
    return newTicket;
  };

  const reconcilePayment = async (txnId: string): Promise<PaymentReconciliation> => {
    await new Promise((r) => setTimeout(r, 1200));
    const updated: PaymentReconciliation = {
      txnId: txnId.toUpperCase(),
      appNo: `AP-REC-${Math.floor(100000 + Math.random() * 900000)}`,
      serviceTitle: 'Application Fee Payment',
      amount: 200,
      gateway: 'Bharat BillPay / SBI Treasury Link',
      bankRef: `BANK-REF-${Math.floor(10000000 + Math.random() * 90000000)}`,
      initiatedAt: new Date().toLocaleString(),
      status: 'SUCCESS',
      receiptUrl: '#'
    };
    setPayments((prev) => [updated, ...prev.filter((p) => p.txnId !== txnId)]);
    return updated;
  };

  const selectedStateObj = STATES.find((s) => s.code === selectedState);

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        selectedState,
        setSelectedState,
        selectedStateObj,
        t,

        user,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        loginAsCitizen,
        logout,

        isLowBandwidthMode,
        toggleLowBandwidthMode,

        vehicles,
        licences,
        challans,
        drafts,
        saveDraft,
        getDraft,
        clearDraft,

        grievances,
        createGrievance,

        payments,
        reconcilePayment
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
