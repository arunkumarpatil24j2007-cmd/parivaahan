import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/services';
import { Truck, CheckCircle2 } from 'lucide-react';

export const PermitsTax: React.FC = () => {
  const permitAndTaxServices = SERVICES.filter(s => s.category === 'permit' || s.category === 'tax');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <Breadcrumb items={[{ label: 'Permits, Tax & eChallan' }]} />

      {/* Visual Header Banner with Expressway Image */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gradient-to-r from-amber-700 to-orange-800 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_highway.jpg"
            alt="National Expressway with FASTag electronic toll collection"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900 via-amber-800/90 to-orange-800/85" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold">
              <Truck className="w-4 h-4 text-amber-200" />
              <span>Commercial Transport & FASTag Transit</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Permits, Road Tax & Traffic eChallan
            </h1>
            <p className="text-sm sm:text-base text-amber-100 leading-relaxed">
              Consolidated portal for All-India National Composite Permits, online road tax payment, and instant clearance of traffic violations via eChallan.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs space-y-2 lg:max-w-xs shrink-0">
            <div className="font-bold text-white uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Instant Digital Clearance</span>
            </div>
            <p className="text-amber-100">
              Pay pending fines with UPI/Cards and receive immediate digital clearance certificates for court/RTO cases.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid with generous row spacing */}
      <div className="pb-32 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-ashoka-navy">
            Permits, Tax & Fine Services ({permitAndTaxServices.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20">
          {permitAndTaxServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};
