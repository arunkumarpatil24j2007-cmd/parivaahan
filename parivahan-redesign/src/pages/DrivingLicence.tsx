import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { StatePicker } from '../components/StatePicker';
import { SERVICES } from '../data/services';
import { useApp } from '../context/AppContext';
import { IdCard, Info, ShieldCheck } from 'lucide-react';

export const DrivingLicence: React.FC = () => {
  const { selectedState, selectedStateObj } = useApp();
  const dlServices = SERVICES.filter(s => s.category === 'licence');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <Breadcrumb items={[{ label: 'Driving Licence Services' }]} />

      {/* Visual Header Banner with Automated RTO Track Image */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gradient-to-r from-ashoka-navy to-ashoka-blue text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/rto_track.jpg"
            alt="Modern Indian automated RTO driving test track with sensor cameras"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ashoka-navy via-ashoka-navy/90 to-ashoka-blue/80" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold">
              <IdCard className="w-4 h-4 text-saffron" />
              <span>Sarathi Citizen Licensing System</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Driving Licence Services
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Apply for new learner and permanent driving licences, renew your DL, request duplicates, or update address details online with contactless Aadhaar e-KYC.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs space-y-2 lg:max-w-xs shrink-0">
            <div className="font-bold text-slate-100 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Key Citizen Rule</span>
            </div>
            <p className="text-slate-200">
              Aadhaar-authenticated applications require <strong>zero RTO visits</strong> for Learner Licences in most participating states.
            </p>
          </div>
        </div>
      </div>

      {/* State Selection Bar */}
      <div className="p-4 rounded-xl bg-card border border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50 text-ashoka-blue">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-ink">
              {selectedState ? `Selected State: ${selectedStateObj?.name}` : 'State Selection Required for Sarathi'}
            </div>
            <div className="text-[11px] text-muted">
              {selectedState ? 'Slot availability and automated track test rules configured for this state.' : 'Please select your state to ensure accurate appointment slots.'}
            </div>
          </div>
        </div>
        <StatePicker variant="compact" label="Active State" />
      </div>

      {/* Services Grid with generous row spacing */}
      <div className="pb-32 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-ashoka-navy">
            Available Licence Applications & Services ({dlServices.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20">
          {dlServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};
