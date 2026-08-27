import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { StatePicker } from '../components/StatePicker';
import { SERVICES } from '../data/services';
import { useApp } from '../context/AppContext';
import { Car, Info, Zap } from 'lucide-react';

export const VehicleRegistration: React.FC = () => {
  const { selectedState, selectedStateObj } = useApp();
  const vehicleServices = SERVICES.filter(s => s.category === 'vehicle');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <Breadcrumb items={[{ label: 'Vehicle Registration Services' }]} />

      {/* Visual Header Banner with Indian EV Charging Station Background */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gradient-to-r from-[#035345] to-[#046A38] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/ev_charging.jpg"
            alt="Modern Indian Solar EV Charging Infrastructure on national expressway"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#023B31] via-[#035345]/90 to-[#046A38]/85" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold">
              <Car className="w-4 h-4 text-emerald-300" />
              <span>Vahan 4.0 Central Vehicle Registry</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Vehicle Registration & RC Services
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Manage your vehicle lifecycle: Transfer ownership, apply for duplicate RC, obtain NOC for inter-state transfers, terminate hypothecation loans, and renew vehicle fitness.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs space-y-2 lg:max-w-xs shrink-0">
            <div className="font-bold text-white uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>Clean EV Exemption</span>
            </div>
            <p className="text-emerald-100">
              Zero emission electric vehicles enjoy 100% road tax waiver and PUC exemption across central portal integrations.
            </p>
          </div>
        </div>
      </div>

      {/* State Selector prompt */}
      <div className="p-4 rounded-xl bg-card border border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-50 text-green">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-ink">
              {selectedState ? `Selected State: ${selectedStateObj?.name}` : 'State Selection Required for Vahan'}
            </div>
            <div className="text-[11px] text-muted">
              {selectedState ? 'State road tax calculations and RTO guidelines loaded.' : 'Select your state to verify state-specific road taxes and fitness centers.'}
            </div>
          </div>
        </div>
        <StatePicker variant="compact" label="Active State" />
      </div>

      {/* Services Grid with generous row spacing */}
      <div className="pb-32 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-ashoka-navy">
            Vehicle & Registration Services ({vehicleServices.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20">
          {vehicleServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};
