import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Bell,
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react';

export interface RTOSlotOption {
  rtoCode: string;
  rtoName: string;
  distance: string;
  automatedTrack: boolean;
  earliestDate: string;
  availableCount: number;
  status: 'HIGH_AVAILABILITY' | 'FAST_FILLING' | 'WAITLIST_ONLY';
}

const NEARBY_RTOS: RTOSlotOption[] = [
  {
    rtoCode: 'DL-01',
    rtoName: 'Mall Road Automated Track (North Delhi)',
    distance: '4.2 km',
    automatedTrack: true,
    earliestDate: 'Tomorrow, 26 Aug',
    availableCount: 42,
    status: 'HIGH_AVAILABILITY'
  },
  {
    rtoCode: 'DL-04',
    rtoName: 'Janakpuri Skill Track (West Delhi)',
    distance: '9.8 km',
    automatedTrack: true,
    earliestDate: 'Thursday, 27 Aug',
    availableCount: 18,
    status: 'FAST_FILLING'
  },
  {
    rtoCode: 'DL-06',
    rtoName: 'Sarai Kale Khan Track (Central Delhi)',
    distance: '12.5 km',
    automatedTrack: false,
    earliestDate: 'Monday, 31 Aug',
    availableCount: 0,
    status: 'WAITLIST_ONLY'
  }
];

const TIME_SLOTS = [
  { id: 'm1', time: '09:00 AM - 10:30 AM', batch: 'Morning 1', available: 12 },
  { id: 'm2', time: '10:30 AM - 12:00 PM', batch: 'Morning 2', available: 16 },
  { id: 'a1', time: '01:00 PM - 02:30 PM', batch: 'Afternoon 1', available: 8 },
  { id: 'a2', time: '02:30 PM - 04:00 PM', batch: 'Afternoon 2', available: 6 }
];

interface SlotBookingStudioProps {
  onSlotConfirmed?: (slotData: { rto: RTOSlotOption; date: string; time: string }) => void;
  isRescheduleMode?: boolean;
}

export const SlotBookingStudio: React.FC<SlotBookingStudioProps> = ({
  onSlotConfirmed,
  isRescheduleMode = false
}) => {
  const [selectedRTO, setSelectedRTO] = useState<RTOSlotOption>(NEARBY_RTOS[0]);
  const [selectedDate, setSelectedDate] = useState('2026-08-26');
  const [selectedSlotId, setSelectedSlotId] = useState('m2');
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedSlot = TIME_SLOTS.find((s) => s.id === selectedSlotId) || TIME_SLOTS[0];

  const handleConfirm = () => {
    setIsConfirmed(true);
    if (onSlotConfirmed) {
      onSlotConfirmed({
        rto: selectedRTO,
        date: selectedDate,
        time: selectedSlot.time
      });
    }
  };

  return (
    <div className="bg-card rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-ashoka-blue" />
          <span>Select RTO Test Slot</span>
        </h3>
        {isRescheduleMode && (
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
            Reschedule Mode
          </span>
        )}
      </div>

      {/* RTO Office Folders/Cards */}
      <div className="space-y-3">
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          1. Select RTO Office
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {NEARBY_RTOS.map((rto) => {
            const isSelected = selectedRTO.rtoCode === rto.rtoCode;
            return (
              <button
                key={rto.rtoCode}
                type="button"
                onClick={() => setSelectedRTO(rto)}
                className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-ashoka-blue bg-blue-50/60 ring-2 ring-ashoka-blue/20 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5 font-black text-ashoka-navy text-sm">
                      <Building2 className="w-4 h-4 text-ashoka-blue" />
                      <span>{rto.rtoCode}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 flex items-center gap-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {rto.distance}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{rto.rtoName}</h4>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Earliest Date</span>
                    <span className="font-semibold text-slate-800">{rto.earliestDate}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      rto.status === 'HIGH_AVAILABILITY'
                        ? 'bg-emerald-100 text-emerald-800'
                        : rto.status === 'FAST_FILLING'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {rto.availableCount > 0 ? `${rto.availableCount} Slots` : 'Waitlist'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Date & Time Slot Picker */}
      {selectedRTO.availableCount > 0 ? (
        <div className="space-y-4 pt-1">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            2. Choose Date & Time
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Appointment Date</label>
              <input
                type="date"
                value={selectedDate}
                min="2026-08-26"
                max="2026-09-30"
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">RTO Office</label>
              <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-ashoka-navy flex items-center gap-2">
                <MapPin className="w-4 h-4 text-ashoka-blue shrink-0" />
                <span className="truncate">{selectedRTO.rtoName}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-600 block">Available Slots</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const isSlotSelected = selectedSlotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSlotSelected
                        ? 'border-ashoka-blue bg-blue-50/70 ring-2 ring-ashoka-blue/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-ashoka-blue" />
                      <span>{slot.time}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                      <span>{slot.batch}</span>
                      <span className="font-semibold text-emerald-700">{slot.available} free</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-amber-700 shrink-0" />
            <span className="text-xs font-bold text-amber-900">
              All slots booked for {selectedRTO.rtoCode}. Join the waitlist for auto-notification.
            </span>
          </div>
          {!waitlistJoined ? (
            <button
              type="button"
              onClick={() => setWaitlistJoined(true)}
              className="py-1.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 transition"
            >
              Join Waitlist
            </button>
          ) : (
            <span className="text-xs font-bold text-emerald-800 shrink-0 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Waitlist Active
            </span>
          )}
        </div>
      )}

      {/* Confirmation & Summary */}
      {selectedRTO.availableCount > 0 && (
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            <span className="font-bold text-slate-900">Slot: </span>
            <span>{selectedRTO.rtoCode} • {selectedDate} • {selectedSlot.time}</span>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="py-2.5 px-5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Confirm Slot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {isConfirmed && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Slot confirmed! Details saved to your application.</span>
        </div>
      )}
    </div>
  );
};
