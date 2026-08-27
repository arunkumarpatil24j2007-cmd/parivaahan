import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import type { Service } from '../data/services';
import {
  IdCard,
  GraduationCap,
  RotateCw,
  Copy,
  MapPin,
  Car,
  ArrowRightLeft,
  FileText,
  FileCheck,
  Building2,
  CalendarCheck,
  Home,
  Trash2,
  Truck,
  Sparkles,
  Gauge,
  CreditCard,
  Search,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  Clock,
  Key,
  Globe,
  ArrowRight
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  IdCard,
  GraduationCap,
  RotateCw,
  Copy,
  MapPin,
  Car,
  ArrowRightLeft,
  FileText,
  FileCheck,
  Building2,
  CalendarCheck,
  Home,
  Trash2,
  Truck,
  Sparkles,
  Gauge,
  CreditCard,
  Search,
  ShieldCheck,
  Smartphone
};

export interface ServiceCardProps {
  service: Service;
  featured?: boolean;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  featured = false,
  className
}) => {
  const IconComponent = iconMap[service.icon] || FileText;

  return (
    <div className={cn('group relative flex flex-col w-full z-10 hover:z-30 focus-within:z-30', className)}>
      <Link
        to={`/service/${service.id}`}
        className="flex flex-col w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-2xl relative"
        aria-label={`${service.title} - ${service.summary}`}
      >
        {/* Main Top Card */}
        <div
          className={cn(
            'relative z-10 flex flex-col justify-between p-5 rounded-2xl bg-card border-2 border-slate-200/80 shadow-xs min-h-[160px] w-full',
            'transition-all duration-300 ease-out group-hover:border-ashoka-blue group-hover:shadow-lg group-hover:-translate-y-1',
            featured ? 'bg-gradient-to-br from-white via-white to-blue-50/50 border-ashoka-blue/40 shadow-sm' : ''
          )}
        >
          {/* Top meta tags */}
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="p-2.5 rounded-xl bg-blue-50 text-ashoka-blue group-hover:bg-ashoka-navy group-hover:text-white transition-colors duration-200 shrink-0 shadow-2xs">
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {service.estTime && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200/70">
                  <Clock className="w-3 h-3 text-slate-500" aria-hidden="true" />
                  <span>{service.estTime.split('(')[0].trim()}</span>
                </span>
              )}
              {service.requiresLogin && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                  <Key className="w-2.5 h-2.5" aria-hidden="true" />
                  Aadhaar
                </span>
              )}
              {service.requiresState && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-ashoka-navy border border-blue-200">
                  <Globe className="w-2.5 h-2.5" aria-hidden="true" />
                  State RTO
                </span>
              )}
            </div>
          </div>

          {/* Attention-Grabbing BOLD Service Title */}
          <div className="my-1.5">
            <h3 className="text-lg sm:text-[19px] font-black tracking-tight text-slate-900 group-hover:text-ashoka-blue transition-colors line-clamp-2 leading-snug">
              {service.title}
            </h3>
          </div>

          {/* Bottom row: Official Fee (Unbolded & Smaller) & Direct Action Pill */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between mt-auto">
            <div className="flex flex-col max-w-[65%]">
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Fee</span>
              <span className="text-[11px] font-normal text-slate-500 truncate">
                {service.fee || 'Free Service'}
              </span>
            </div>

            <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 text-ashoka-navy group-hover:bg-ashoka-navy group-hover:text-white text-xs font-bold transition-all shadow-2xs shrink-0">
              <span>Start</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Hover Bottom Drawer (Boulder style) */}
        <div
          className={cn(
            'absolute top-[96%] left-0 right-0 z-0',
            'pt-3 px-4 pb-3.5 rounded-b-2xl border-x-2 border-b-2 border-slate-200/90 bg-slate-50 shadow-md',
            'opacity-0 -translate-y-2 pointer-events-none transition-all duration-300 ease-out',
            'group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto',
            'group-hover:border-ashoka-blue/60'
          )}
        >
          <p className="text-xs text-slate-700 font-medium leading-relaxed mb-2">
            {service.summary}
          </p>

          <div className="flex items-center justify-between text-[11px] font-bold text-ashoka-blue pt-2 border-t border-slate-200">
            <span>Online Application Flow</span>
            <span className="flex items-center gap-0.5">
              Proceed <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
