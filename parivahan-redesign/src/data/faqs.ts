export interface FAQItem {
  q: string;
  a: string;
  category: 'licence' | 'vehicle' | 'echallan' | 'general';
}

export const FAQS: FAQItem[] = [
  {
    q: 'Can I apply for a Learner’s Licence online without visiting the RTO?',
    a: 'Yes, in most states/UTs (e.g. Delhi, UP, Maharashtra, Karnataka), if you authenticate using your Aadhaar card and pass the online computerised audio-video test from your home device, the Learner Licence is issued electronically without needing an RTO visit.',
    category: 'licence'
  },
  {
    q: 'What is the validity period of a Learner’s Licence and permanent Driving Licence?',
    a: 'A Learner Licence is valid across India for 6 months from the date of issue. You can apply for a permanent Driving Licence after 30 days of holding the LL. A permanent DL for non-transport vehicles is valid for 20 years or until age 40 (whichever is earlier), after which it is renewed every 10 or 5 years.',
    category: 'licence'
  },
  {
    q: 'How do I update my mobile number or address in my Driving Licence?',
    a: 'Go to the "Change of Address in DL" or "Mobile Number Update" service on Sarathi Parivahan. You will need to authenticate with your DL number, submit updated Aadhaar/address proof, and pay the nominal service charge online.',
    category: 'licence'
  },
  {
    q: 'What should I do if my Registration Certificate (RC) is lost or stolen?',
    a: 'First, file a Lost Document Report (LDR) or police FIR. Then apply online for "Issue of Duplicate RC" on the Vahan citizen portal, upload the police complaint copy, Form 26, valid insurance, and PUC, and pay the duplicate card fee.',
    category: 'vehicle'
  },
  {
    q: 'How long can I drive my vehicle in another state without changing registration?',
    a: 'Under Section 47 of the Motor Vehicles Act, you can drive your registered vehicle in another Indian state for up to 12 months without re-registering. For stays exceeding 12 months, you must obtain an NOC from the home RTO and apply for a new state registration mark.',
    category: 'vehicle'
  },
  {
    q: 'How do I remove bank loan hypothecation (HP) from my RC after loan completion?',
    a: 'Obtain Form 35 with bank endorsement and a No Objection / Loan Closure Certificate from your financier. Apply online for "Hypothecation Termination (HPT)", upload these documents, pay the fee, and an updated RC will be generated.',
    category: 'vehicle'
  },
  {
    q: 'Are digital documents on DigiLocker and mParivahan legally valid during traffic checks?',
    a: 'Yes. Under Rule 139 of the Central Motor Vehicles Rules (CMVR) and Ministry advisory RT-11036/64/2017-MVL, digital Driving Licences and Vehicle RC documents presented via official DigiLocker or mParivahan apps carry equal legal validity to physical documents.',
    category: 'general'
  },
  {
    q: 'How can I dispute an incorrect or fake traffic eChallan issued on my vehicle?',
    a: 'Visit the official eChallan portal (echallan.parivahan.gov.in), enter your Challan or Vehicle Number, click on "Grievance / Dispute", upload photographic or documentary proof (e.g. proof of vehicle present elsewhere), and the traffic commissioner cell will review the citation.',
    category: 'echallan'
  },
  {
    q: 'What is the Green Tax and when is vehicle fitness renewal required for private cars?',
    a: 'Private non-transport vehicles must renew their Certificate of Fitness / Registration after 15 years from the initial date of registration, and subsequently every 5 years upon passing physical inspection. State governments levy Green Tax during this renewal.',
    category: 'vehicle'
  },
  {
    q: 'Why do I need to select my state before accessing vehicle and licence services?',
    a: 'Motor vehicle administration and road taxes are state-governed subjects under the Motor Vehicles Act. Specific fees, RTO jurisdictions, slot booking rules, and Aadhaar-contactless workflows differ across states.',
    category: 'general'
  }
];
