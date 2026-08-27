export type ServiceCategory = 'licence' | 'vehicle' | 'permit' | 'tax' | 'info';

export type Service = {
  id: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  icon: string; // lucide icon name
  requiresState: boolean;
  requiresLogin: boolean;
  steps: string[]; // plain-language steps
  docsNeeded: string[];
  estTime: string;
  fee: string;
  externalUrl: string; // real destination on parivahan
  popular?: boolean;
};

export const SERVICES: Service[] = [
  {
    id: 'learners-licence',
    title: "Apply for Learner's Licence (LL)",
    category: 'licence',
    summary: 'First step to getting a driving licence. Take an online Aadhaar-authenticated test from home in participating states.',
    icon: 'GraduationCap',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Select your state and authenticate using Aadhaar or mobile OTP.',
      'Fill in applicant personal details, blood group, and address.',
      'Upload supporting documents (Age proof and Address proof).',
      'Pay application and test fees securely online.',
      'Take the online Learner Licence computer test or book an RTO slot.',
      'Download and print your electronic Learner Licence immediately upon passing.'
    ],
    docsNeeded: [
      'Aadhaar Card (for contactless online application)',
      'Proof of Age (Birth Certificate, 10th Marksheet, or Passport)',
      'Proof of Address (Utility bill, Voter ID, or Rental agreement)',
      'Passport size photograph and digital signature scan',
      'Medical Certificate Form 1A (if aged above 40 years)'
    ],
    estTime: 'Same day (online) / 3-5 days',
    fee: '₹150 - ₹200 (varies by state)',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: true
  },
  {
    id: 'driving-licence-new',
    title: 'Apply for New Driving Licence (DL)',
    category: 'licence',
    summary: 'Apply for permanent driving licence after completing minimum 30 days with a valid Learner Licence.',
    icon: 'IdCard',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter your valid Learner Licence number and Date of Birth.',
      'Select vehicle classes (e.g. Motorcycle with Gear, Light Motor Vehicle).',
      'Book a convenient Driving Skill Test appointment slot at your local RTO.',
      'Pay driving licence fee online and download appointment slip.',
      'Appear for the practical driving test with your vehicle at the RTO track.',
      'Upon passing, DL is printed and dispatched to your registered address via Speed Post.'
    ],
    docsNeeded: [
      'Valid Learner Licence',
      'Application Form 2 (auto-generated)',
      'Driving school certificate Form 5 (for commercial/transport vehicles)',
      'Slot booking confirmation slip',
      'Vehicle with valid Insurance and PUC for taking the driving test'
    ],
    estTime: '7 - 15 working days',
    fee: '₹200 - ₹500 + test fee',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: false
  },
  {
    id: 'driving-licence-renewal',
    title: 'Renewal of Driving Licence',
    category: 'licence',
    summary: 'Renew your expired or expiring driving licence without re-taking the driving test.',
    icon: 'RotateCw',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter your DL number and Date of Birth to fetch current records.',
      'Verify details and submit request for DL renewal.',
      'Upload Form 1A medical fitness certificate (mandatory if age > 40).',
      'Pay renewal fee and speed post delivery charges online.',
      'Track status online; renewed Smart Card DL will be delivered to your address.'
    ],
    docsNeeded: [
      'Existing Original Driving Licence',
      'Form 1A Medical Certificate (for applicants over 40 years)',
      'Proof of current address (if changing registered address)',
      'Recent passport-size photo and signature'
    ],
    estTime: '5 - 10 working days',
    fee: '₹200 (within grace period) + postal charges',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: true
  },
  {
    id: 'driving-licence-duplicate',
    title: 'Issue of Duplicate Driving Licence',
    category: 'licence',
    summary: 'Get a duplicate DL if your original licence is lost, stolen, mutilated, or torn.',
    icon: 'Copy',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter existing DL number and Date of Birth.',
      'Select "Issue of Duplicate DL" and specify reason (Lost / Torn / Damaged).',
      'Upload police LDR/FIR (if lost) or upload photo of damaged licence.',
      'Pay duplicate card fees online.',
      'Receive duplicate driving licence via registered post.'
    ],
    docsNeeded: [
      'Police Lost Document Report (LDR) / FIR (if licence lost/stolen)',
      'Affidavit / Self-declaration of lost licence',
      'Mutilated / Defaced original licence (if damaged)',
      'Aadhaar card / Proof of Identity'
    ],
    estTime: '5 - 7 working days',
    fee: '₹200 - ₹400',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: false
  },
  {
    id: 'dl-change-address',
    title: 'Change of Address in Driving Licence',
    category: 'licence',
    summary: 'Update your registered permanent or present residential address on your driving licence.',
    icon: 'MapPin',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Authenticate with DL Number and Date of Birth.',
      'Input your new residential address details.',
      'Upload valid new address proof matching the updated address.',
      'Pay address endorsement fee online.',
      'Download updated digital DL on DigiLocker or wait for new card dispatch.'
    ],
    docsNeeded: [
      'Original Driving Licence',
      'Valid Address Proof (Aadhaar / Passport / Voter ID / Utility bill)',
      'Recent passport size photograph'
    ],
    estTime: '3 - 7 working days',
    fee: '₹200 + smart card fee',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: false
  },
  {
    id: 'driving-lessons',
    title: 'Driving Lessons & Training (ADTC)',
    category: 'licence',
    summary: 'Enrol in government-accredited driving training centres for professional instruction and automatic driving test exemption.',
    icon: 'Car',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Search for accredited driver training centres (ADTC) near your pin code.',
      'Select vehicle category (2-wheeler, 4-wheeler, or commercial transport).',
      'Enrol online and choose your preferred theory and simulator batch schedule.',
      'Complete practical track driving and emergency response training.',
      'Receive official passing certificate which exempts you from the RTO driving skill test.'
    ],
    docsNeeded: [
      "Valid Learner's Licence (LL)",
      'Identity & Address Proof (Aadhaar Card)',
      'Passport size photographs'
    ],
    estTime: '15 - 30 days course',
    fee: 'Set by accredited training institute',
    externalUrl: 'https://sarathi.parivahan.gov.in',
    popular: false
  },
  {
    id: 'new-vehicle-rc',
    title: 'New Vehicle Registration (RC)',
    category: 'vehicle',
    summary: 'Register a newly purchased brand-new or imported motor vehicle with your local Registering Authority.',
    icon: 'Car',
    requiresState: true,
    requiresLogin: true,
    steps: [
      'Authorized dealer initiates Form 20 and Form 21 digitally on Vahan portal.',
      'Citizen verifies vehicle details, owner information, and insurance coverage.',
      'Pay one-time Road Tax and Registration fees.',
      'High Security Registration Plate (HSRP) is fitted at dealership.',
      'Digital RC generated; physical Smart Card RC dispatched by post.'
    ],
    docsNeeded: [
      'Sale Certificate in Form 21 provided by manufacturer/dealer',
      'Roadworthiness certificate in Form 22 from manufacturer',
      'Valid Motor Insurance Certificate',
      'Address Proof and Identity Proof of buyer (Aadhaar / PAN)',
      'Customs clearance document (if imported vehicle)'
    ],
    estTime: '2 - 5 working days',
    fee: 'State Road Tax % + ₹600 registration fee',
    externalUrl: 'https://vahan.parivahan.gov.in/vahanservice/',
    popular: false
  },
  {
    id: 'rc-transfer-ownership',
    title: 'Transfer of Vehicle Ownership',
    category: 'vehicle',
    summary: 'Transfer vehicle registration to the buyer after a sale, succession, or public auction.',
    icon: 'ArrowRightLeft',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter Vehicle Registration Number and Chassis Number (last 5 digits).',
      'Select "Transfer of Ownership" and input Buyer details.',
      'Generate and digitally sign Form 29 & Form 30.',
      'Upload signed sale documents, insurance, and PUC certificate.',
      'Pay transfer fee and road tax adjustment (if applicable).',
      'Buyer receives newly endorsed RC with updated ownership.'
    ],
    docsNeeded: [
      'Original Certificate of Registration (RC)',
      'Form 29 & Form 30 signed by both buyer and seller',
      'Valid Vehicle Insurance Certificate',
      'Valid Pollution Under Control (PUC) Certificate',
      'Address proof and PAN card / Form 60 of the buyer',
      'NOC from financier (if vehicle was on loan)'
    ],
    estTime: '7 - 14 working days',
    fee: '₹300 - ₹1,000 (based on vehicle category)',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: true
  },
  {
    id: 'rc-duplicate',
    title: 'Apply for Duplicate RC',
    category: 'vehicle',
    summary: 'Obtain a replacement Vehicle Registration Certificate if original is lost, stolen, or damaged.',
    icon: 'FileText',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter Vehicle Registration No. and last 5 digits of Chassis No.',
      'Select "Issue of Duplicate RC" on Vahan Citizen Services.',
      'Upload Form 26 and Police report / damaged RC photo.',
      'Pay nominal duplicate RC fee online.',
      'Download provisional acknowledgement or track dispatch of physical card.'
    ],
    docsNeeded: [
      'Form 26 (Application for duplicate RC)',
      'Police Missing Report / FIR (if lost)',
      'Valid Insurance and Pollution (PUC) Certificate',
      'Engine and Chassis pencil print (if asked by RTO)',
      'Identity and Address proof of registered owner'
    ],
    estTime: '5 - 10 working days',
    fee: '₹300 - ₹600',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'rc-noc',
    title: 'No Objection Certificate (NOC)',
    category: 'vehicle',
    summary: 'Get an NOC from the registered RTO when moving your vehicle permanently to another state.',
    icon: 'FileCheck',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Input Vehicle Reg No. and verify vehicle details.',
      'Fill in Form 28 specifying destination state and new RTO code.',
      'Upload original RC, valid insurance, tax clearance, and PUC.',
      'Pay online NOC application fee.',
      'RTO verifies absence of police cases and issues digital NOC.'
    ],
    docsNeeded: [
      'Application in Form 28 (in quadruplicate)',
      'Certified copy of Registration Certificate (RC)',
      'Valid Insurance Certificate and PUC',
      'Commercial tax clearance (for commercial vehicles)',
      'Police clearance report / Crime record bureau clearance'
    ],
    estTime: '7 - 15 working days',
    fee: '₹100 - ₹300',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'rc-hypothecation',
    title: 'Hypothecation Addition / Termination (HP)',
    category: 'vehicle',
    summary: 'Add bank hypothecation when taking an auto loan or remove it (HPA/HPT) once the loan is fully repaid.',
    icon: 'Building2',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter Vehicle Number and authenticate via owner mobile OTP.',
      'Select Hypothecation Termination (Form 35) or Addition (Form 34).',
      'Upload Bank NOC / Loan Closure Letter and Form 35 with bank seal.',
      'Pay endorsement fee online.',
      'Updated RC without bank hypothecation is printed and dispatched.'
    ],
    docsNeeded: [
      'Original Registration Certificate (RC)',
      'Form 35 signed by Financier (for termination)',
      'Bank Loan Clearance / No Due Certificate',
      'Valid Insurance Policy',
      'Valid Pollution Under Control Certificate'
    ],
    estTime: '3 - 7 working days',
    fee: '₹200 - ₹500',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'rc-renewal',
    title: 'Renewal of Vehicle Registration (Fitness/RC)',
    category: 'vehicle',
    summary: 'Renew registration for private vehicles older than 15 years after physical fitness inspection.',
    icon: 'CalendarCheck',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Enter Registration details and initiate Form 25.',
      'Book vehicle fitness inspection appointment at your RTO test track.',
      'Pay Green Tax and re-registration fees online.',
      'Take vehicle for physical inspection at RTO.',
      'RC renewed for next 5 years upon passing vehicle fitness inspection.'
    ],
    docsNeeded: [
      'Application in Form 25',
      'Original Certificate of Registration',
      'Valid Insurance Certificate',
      'Valid PUC Certificate',
      'Payment receipt of Road Tax / Green Tax'
    ],
    estTime: '7 - 10 working days',
    fee: '₹1,000 - ₹5,000 (Green Tax + Fee)',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'rc-change-address',
    title: 'Change of Address in Vehicle RC',
    category: 'vehicle',
    summary: 'Update registered residential address on your Vehicle Registration Certificate.',
    icon: 'Home',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Authenticate with Vehicle Number and Chassis number.',
      'Submit Form 33 with new address details.',
      'Upload new proof of residence and existing RC copy.',
      'Pay address alteration fee online.',
      'New smart card RC is mailed to updated residence.'
    ],
    docsNeeded: [
      'Form 33 (Application for change of address in RC)',
      'Original Registration Certificate',
      'Proof of new address (Aadhaar, Passport, Utility bill)',
      'Valid Insurance and PUC Certificate',
      'Financier NOC (if vehicle is under loan)'
    ],
    estTime: '5 - 10 working days',
    fee: '₹300 - ₹500',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'rc-cancellation',
    title: 'Cancellation of Registration Certificate',
    category: 'vehicle',
    summary: 'Cancel vehicle RC in case of permanent scrapping, total loss in accident, or vehicle destruction.',
    icon: 'Trash2',
    requiresState: true,
    requiresLogin: false,
    steps: [
      'Submit application for RC cancellation under Section 55 of MV Act.',
      'Surrender original RC and vehicle number plates.',
      'Upload Certificate of Deposit (COD) from Registered Vehicle Scrapping Facility (RVSF).',
      'Pay zero or nominal cancellation fee.',
      'RTO confirms deregistration and issues Scrapping Confirmation.'
    ],
    docsNeeded: [
      'Original Registration Certificate',
      'Certificate of Scrapping / Certificate of Deposit from authorized RVSF',
      'Chassis cut-out metal piece (if required)',
      'Affidavit of no pending dues or court cases',
      'Insurance company total-loss letter (if accidental write-off)'
    ],
    estTime: '3 - 7 working days',
    fee: 'Nil / ₹100',
    externalUrl: 'https://parivahan.gov.in/en/content/other-services-page',
    popular: false
  },
  {
    id: 'national-permit',
    title: 'National Permit for Goods Vehicles',
    category: 'permit',
    summary: 'Apply for or renew all-India National Permit (Form 48) and pay consolidated national composite permit fee.',
    icon: 'Truck',
    requiresState: true,
    requiresLogin: true,
    steps: [
      'Log into the National Permit Portal with vehicle details.',
      'Verify Fitness, Insurance, and National Permit authorization validity.',
      'Select payment mode for National Permit Fee (Central + State composite).',
      'Make online payment via Bharatkosh / State portal gateway.',
      'Instantly download digitally signed Form 48 National Permit document.'
    ],
    docsNeeded: [
      'Valid Vehicle RC with commercial goods carriage classification',
      'Valid Vehicle Fitness Certificate',
      'Valid Insurance Certificate',
      'Valid PUC and FASTag active tag'
    ],
    estTime: 'Instant / Same Day',
    fee: '₹16,500 / year (Standard Composite Fee)',
    externalUrl: 'https://vahan.parivahan.gov.in/npermit/',
    popular: false
  },
  {
    id: 'fancy-number',
    title: 'Fancy / Choice Registration Number Booking',
    category: 'vehicle',
    summary: 'Participate in online e-Auction or select reserved VIP registration numbers for your new vehicle.',
    icon: 'Sparkles',
    requiresState: true,
    requiresLogin: true,
    steps: [
      'Register and log in to the Fancy Number e-Auction system.',
      'Browse available VIP/choice number lists across current series.',
      'Pay registration fee and reserve desired number or bid in e-Auction.',
      'Upon winning bid, pay balance amount within stipulated time.',
      'Download allotment letter and submit to vehicle dealer for HSRP stamping.'
    ],
    docsNeeded: [
      'Buyer Identity & Address proof (Aadhaar / PAN)',
      'Vehicle purchase booking slip / Invoice copy',
      'Bank details for security deposit refunds'
    ],
    estTime: '2 - 5 days (e-Auction window)',
    fee: '₹5,000 - ₹5,00,000+ (depending on VIP category/bidding)',
    externalUrl: 'https://fancy.parivahan.gov.in/fancy/',
    popular: true
  },
  {
    id: 'puc-certificate',
    title: 'Pollution Under Control (PUC) Status & Certificate',
    category: 'vehicle',
    summary: 'Check emission compliance status, find authorized testing centers, and download PUC Certificate online.',
    icon: 'Gauge',
    requiresState: false,
    requiresLogin: false,
    steps: [
      'Visit any authorized RTO-connected emission testing center.',
      'Tester measures tailpipe emissions and syncs live data with Vahan.',
      'Enter Registration Number and last 5 digits of Chassis No. online.',
      'View emission readings (CO, HC, Smoke density) and test validity date.',
      'Download and print official QR-coded PUC Certificate.'
    ],
    docsNeeded: [
      'Vehicle with current registration number',
      'Previous PUC receipt (if available)'
    ],
    estTime: 'Instant (10 minutes at test center)',
    fee: '₹60 - ₹150 (depends on fuel type: Petrol/Diesel/CNG)',
    externalUrl: 'https://vahan.parivahan.gov.in/puc/',
    popular: true
  },
  {
    id: 'echallan-payment',
    title: 'Pay Traffic eChallan (Fines)',
    category: 'tax',
    summary: 'Search and clear pending traffic violations, camera penalties, and speeding tickets online instantly.',
    icon: 'CreditCard',
    requiresState: false,
    requiresLogin: false,
    steps: [
      'Search by Challan Number, Vehicle Number, or Driving Licence Number.',
      'Review violation photo evidence, timestamp, and section penalised.',
      'Select unpaid challans and click "Pay Now".',
      'Complete transaction securely through Government payment gateway (ePay / NetBanking / UPI).',
      'Download digital payment receipt and clearance acknowledgement.'
    ],
    docsNeeded: [
      'Challan Number OR Vehicle Number + Chassis/Engine number',
      'UPI / Debit Card / Net Banking access for payment'
    ],
    estTime: 'Instant (2 minutes)',
    fee: 'As specified in the individual traffic ticket',
    externalUrl: 'https://echallan.parivahan.gov.in/',
    popular: true
  },
  {
    id: 'know-vehicle-details',
    title: 'Know Your Vehicle Details (RC Lookup)',
    category: 'info',
    summary: 'Verify vehicle ownership, fitness validity, insurance expiry, road tax status, and financing status.',
    icon: 'Search',
    requiresState: false,
    requiresLogin: false,
    steps: [
      'Enter vehicle registration number in standard format (e.g. DL01AB1234).',
      'Authenticate with security CAPTCHA / Mobile OTP.',
      'Instantly review verified vehicle specifications, registration date, and active status.'
    ],
    docsNeeded: [
      'Vehicle Registration Number'
    ],
    estTime: 'Instant',
    fee: 'Free of Cost',
    externalUrl: 'https://parivahan.gov.in/en/content/license-registration-details-page',
    popular: true
  },
  {
    id: 'know-licence-details',
    title: 'Know Your Licence Details (DL Lookup)',
    category: 'info',
    summary: 'Check driving licence validity, authorized vehicle categories, badge details, and endorsements.',
    icon: 'ShieldCheck',
    requiresState: false,
    requiresLogin: false,
    steps: [
      'Enter Driving Licence Number and Date of Birth of holder.',
      'Verify security code.',
      'View comprehensive validity terms (Non-Transport & Transport) and endorsement status.'
    ],
    docsNeeded: [
      'Driving Licence Number',
      'Date of Birth'
    ],
    estTime: 'Instant',
    fee: 'Free of Cost',
    externalUrl: 'https://parivahan.gov.in/en/content/license-registration-details-page',
    popular: false
  },
  {
    id: 'mparivahan-app',
    title: 'mParivahan NextGen Mobile App',
    category: 'info',
    summary: 'Carry legally valid digital Virtual RC and Virtual DL on your smartphone without carrying physical cards.',
    icon: 'Smartphone',
    requiresState: false,
    requiresLogin: false,
    steps: [
      'Download mParivahan app from Google Play Store or Apple App Store.',
      'Create citizen account using Mobile Number and Aadhaar verification.',
      'Add your vehicle RC and DL to generate secure encrypted QR Virtual Cards.',
      'Present Virtual documents to traffic police (recognized under Rule 139 of CMVR).'
    ],
    docsNeeded: [
      'Mobile phone with internet access',
      'Vehicle Registration Number and Chassis Number',
      'Driving Licence Number and DOB'
    ],
    estTime: 'Instant download',
    fee: 'Free of Cost',
    externalUrl: 'https://play.google.com/store/apps/details?id=com.nic.mparivahan',
    popular: false
  }
];
