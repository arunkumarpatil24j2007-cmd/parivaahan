export interface RTOInfo {
  stateCode: string;
  stateName: string;
  rtoCode: string;
  rtoName: string;
  district: string;
}

const RTO_DATABASE: Record<string, RTOInfo> = {
  // Delhi
  'DL01': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-01', rtoName: 'Mall Road (North Delhi RTO)', district: 'North Delhi' },
  'DL02': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-02', rtoName: 'IP Depot (New Delhi RTO)', district: 'New Delhi' },
  'DL03': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-03', rtoName: 'Sheikh Sarai (South Delhi RTO)', district: 'South Delhi' },
  'DL04': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-04', rtoName: 'Janakpuri (West Delhi RTO)', district: 'West Delhi' },
  'DL05': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-05', rtoName: 'Loni Road (North East Delhi RTO)', district: 'North East Delhi' },
  'DL06': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-06', rtoName: 'Sarai Kale Khan (Central Delhi RTO)', district: 'Central Delhi' },
  'DL07': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-07', rtoName: 'Mayur Vihar (East Delhi RTO)', district: 'East Delhi' },
  'DL08': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-08', rtoName: 'Wazirpur (North West Delhi RTO)', district: 'North West Delhi' },
  'DL09': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-09', rtoName: 'Palam (South West Delhi RTO)', district: 'South West Delhi' },
  'DL10': { stateCode: 'DL', stateName: 'Delhi', rtoCode: 'DL-10', rtoName: 'Raja Garden (West Delhi II RTO)', district: 'West Delhi' },

  // Maharashtra
  'MH01': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-01', rtoName: 'Mumbai Central (Tardeo)', district: 'Mumbai City' },
  'MH02': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-02', rtoName: 'Mumbai West (Andheri)', district: 'Mumbai Suburban' },
  'MH03': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-03', rtoName: 'Mumbai East (Wadala)', district: 'Mumbai Suburban' },
  'MH04': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-04', rtoName: 'Thane RTO', district: 'Thane' },
  'MH12': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-12', rtoName: 'Pune Central RTO', district: 'Pune' },
  'MH14': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-14', rtoName: 'Pimpri-Chinchwad RTO', district: 'Pune' },
  'MH20': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-20', rtoName: 'Aurangabad / Chhatrapati Sambhajinagar', district: 'Aurangabad' },
  'MH31': { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: 'MH-31', rtoName: 'Nagpur City RTO', district: 'Nagpur' },

  // Karnataka
  'KA01': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-01', rtoName: 'Koramangala (Bengaluru Central)', district: 'Bengaluru Urban' },
  'KA02': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-02', rtoName: 'Rajajinagar (Bengaluru West)', district: 'Bengaluru Urban' },
  'KA03': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-03', rtoName: 'Indiranagar (Bengaluru East)', district: 'Bengaluru Urban' },
  'KA04': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-04', rtoName: 'Yeshwanthpur (Bengaluru North)', district: 'Bengaluru Urban' },
  'KA05': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-05', rtoName: 'Jayanagar (Bengaluru South)', district: 'Bengaluru Urban' },
  'KA09': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-09', rtoName: 'Mysuru City RTO', district: 'Mysuru' },
  'KA20': { stateCode: 'KA', stateName: 'Karnataka', rtoCode: 'KA-20', rtoName: 'Udupi RTO', district: 'Udupi' },

  // Tamil Nadu
  'TN01': { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: 'TN-01', rtoName: 'Chennai Central (Ayanavaram)', district: 'Chennai' },
  'TN02': { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: 'TN-02', rtoName: 'Chennai North West (Anna Nagar)', district: 'Chennai' },
  'TN07': { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: 'TN-07', rtoName: 'Chennai South (Thiruvanmiyur)', district: 'Chennai' },
  'TN37': { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: 'TN-37', rtoName: 'Coimbatore South RTO', district: 'Coimbatore' },

  // Uttar Pradesh
  'UP14': { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: 'UP-14', rtoName: 'Ghaziabad RTO', district: 'Ghaziabad' },
  'UP16': { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: 'UP-16', rtoName: 'Noida / Gautam Buddha Nagar RTO', district: 'Gautam Buddha Nagar' },
  'UP32': { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: 'UP-32', rtoName: 'Lucknow Transport Nagar RTO', district: 'Lucknow' },
  'UP78': { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: 'UP-78', rtoName: 'Kanpur Nagar RTO', district: 'Kanpur' },

  // Rajasthan
  'RJ14': { stateCode: 'RJ', stateName: 'Rajasthan', rtoCode: 'RJ-14', rtoName: 'Jaipur South RTO', district: 'Jaipur' },
  'RJ45': { stateCode: 'RJ', stateName: 'Rajasthan', rtoCode: 'RJ-45', rtoName: 'Jaipur North RTO', district: 'Jaipur' },

  // Telangana
  'TS09': { stateCode: 'TS', stateName: 'Telangana', rtoCode: 'TS-09', rtoName: 'Hyderabad Central (Khairatabad)', district: 'Hyderabad' },
  'TS07': { stateCode: 'TS', stateName: 'Telangana', rtoCode: 'TS-07', rtoName: 'Ranga Reddy (Attapur)', district: 'Ranga Reddy' },

  // Gujarat
  'GJ01': { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: 'GJ-01', rtoName: 'Ahmedabad (Subhash Bridge)', district: 'Ahmedabad' },
  'GJ06': { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: 'GJ-06', rtoName: 'Vadodara City RTO', district: 'Vadodara' },

  // Haryana
  'HR26': { stateCode: 'HR', stateName: 'Haryana', rtoCode: 'HR-26', rtoName: 'Gurugram North RTO', district: 'Gurugram' },
  'HR51': { stateCode: 'HR', stateName: 'Haryana', rtoCode: 'HR-51', rtoName: 'Faridabad RTO', district: 'Faridabad' }
};

const STATE_PREFIX_MAP: Record<string, { code: string; name: string }> = {
  'AP': { code: 'AP', name: 'Andhra Pradesh' },
  'AR': { code: 'AR', name: 'Arunachal Pradesh' },
  'AS': { code: 'AS', name: 'Assam' },
  'BR': { code: 'BR', name: 'Bihar' },
  'CG': { code: 'CG', name: 'Chhattisgarh' },
  'CH': { code: 'CH', name: 'Chandigarh' },
  'DL': { code: 'DL', name: 'Delhi' },
  'GA': { code: 'GA', name: 'Goa' },
  'GJ': { code: 'GJ', name: 'Gujarat' },
  'HR': { code: 'HR', name: 'Haryana' },
  'HP': { code: 'HP', name: 'Himachal Pradesh' },
  'JK': { code: 'JK', name: 'Jammu & Kashmir' },
  'JH': { code: 'JH', name: 'Jharkhand' },
  'KA': { code: 'KA', name: 'Karnataka' },
  'KL': { code: 'KL', name: 'Kerala' },
  'LA': { code: 'LA', name: 'Ladakh' },
  'MP': { code: 'MP', name: 'Madhya Pradesh' },
  'MH': { code: 'MH', name: 'Maharashtra' },
  'MN': { code: 'MN', name: 'Manipur' },
  'ML': { code: 'ML', name: 'Meghalaya' },
  'MZ': { code: 'MZ', name: 'Mizoram' },
  'NL': { code: 'NL', name: 'Nagaland' },
  'OD': { code: 'OD', name: 'Odisha' },
  'PB': { code: 'PB', name: 'Punjab' },
  'PY': { code: 'PY', name: 'Puducherry' },
  'RJ': { code: 'RJ', name: 'Rajasthan' },
  'SK': { code: 'SK', name: 'Sikkim' },
  'TN': { code: 'TN', name: 'Tamil Nadu' },
  'TS': { code: 'TS', name: 'Telangana' },
  'TR': { code: 'TR', name: 'Tripura' },
  'UP': { code: 'UP', name: 'Uttar Pradesh' },
  'UK': { code: 'UK', name: 'Uttarakhand' },
  'WB': { code: 'WB', name: 'West Bengal' }
};

/**
 * Auto-detects state and RTO from any vehicle registration or DL string
 * Example inputs: "DL 01 AB 1234", "DL-01-20230012345", "KA01", "MH12DE4321"
 */
export function detectRTOFromNumber(input: string): RTOInfo | null {
  if (!input) return null;
  const clean = input.replace(/[\s\-_]/g, '').toUpperCase();
  if (clean.length < 2) return null;

  // Try 4-character exact RTO key first (e.g. DL01, MH12, KA01)
  const fourChar = clean.substring(0, 4);
  if (RTO_DATABASE[fourChar]) {
    return RTO_DATABASE[fourChar];
  }

  // Fallback to 2-character state code
  const twoChar = clean.substring(0, 2);
  const stateMatch = STATE_PREFIX_MAP[twoChar];
  if (stateMatch) {
    return {
      stateCode: stateMatch.code,
      stateName: stateMatch.name,
      rtoCode: `${twoChar}-RTO`,
      rtoName: `${stateMatch.name} Regional Transport Office`,
      district: 'State Jurisdiction'
    };
  }

  return null;
}
