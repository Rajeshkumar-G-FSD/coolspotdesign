import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, CheckCircle2, ShieldCheck, Sparkles, CreditCard, Clock, MapPin, Printer } from 'lucide-react';
import { Room, BookingState } from '../types';
import { RETREAT_ROOMS, RETREAT_ADDONS } from '../data/retreatData';

interface BookingModalProps {
  isOpen: boolean;
  selectedRoom: Room | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  selectedRoom,
  onClose,
}) => {
  // Default dates: tomorrow and 3 days later
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkoutDate = new Date();
  checkoutDate.setDate(checkoutDate.getDate() + 4);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [bookingState, setBookingState] = useState<BookingState>({
    roomId: selectedRoom ? selectedRoom.id : RETREAT_ROOMS[0].id,
    checkIn: formatDate(tomorrow),
    checkOut: formatDate(checkoutDate),
    guests: 2,
    addons: [],
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const currentRoom =
    RETREAT_ROOMS.find((r) => r.id === bookingState.roomId) || RETREAT_ROOMS[0];

  // Calculate nights
  const d1 = new Date(bookingState.checkIn);
  const d2 = new Date(bookingState.checkOut);
  const diffTime = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
  const nights = isNaN(diffTime) || diffTime < 1 ? 1 : diffTime;

  // Addons total
  const addonsTotal = bookingState.addons.reduce((sum, addonId) => {
    const addon = RETREAT_ADDONS.find((a) => a.id === addonId);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const roomTotal = currentRoom.pricePerNight * nights;
  const subtotal = roomTotal + addonsTotal;
  const conservationLevy = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + conservationLevy;

  const handleToggleAddon = (id: string) => {
    setBookingState((prev) => ({
      ...prev,
      addons: prev.addons.includes(id)
        ? prev.addons.filter((item) => item !== id)
        : [...prev.addons, id],
    }));
  };

  const handleCompleteReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingState.guestName || !bookingState.guestEmail) return;
    const randomRef = 'LR-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmationCode(randomRef);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-[#F8F7F4] text-[#1E231F] w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl shadow-2xl border border-[#E8E6DF] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-[#E8E6DF] flex items-center justify-between sticky top-0 bg-[#F8F7F4]/95 backdrop-blur-md z-20">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B3D] font-semibold">
              Reservation Concierge
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1E231F] mt-0.5">
              {isSubmitted ? 'Reservation Confirmed' : 'Reserve Your Sanctuary'}
            </h2>
          </div>
          <button
            onClick={handleReset}
            className="p-2 hover:bg-[#ECE9E1] rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1">
          {isSubmitted ? (
            /* Confirmation View */
            <div className="space-y-8 text-center max-w-xl mx-auto py-6">
              <div className="w-16 h-16 bg-[#1F3024] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 size={36} />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-3xl text-[#1E231F]">
                  We look forward to welcoming you.
                </h3>
                <p className="text-xs sm:text-sm text-[#5C645D]">
                  A confirmation voucher and pre-arrival guide have been sent to{' '}
                  <strong className="text-[#1E231F]">{bookingState.guestEmail}</strong>.
                </p>
              </div>

              {/* Booking Voucher Card */}
              <div className="bg-white rounded-xl p-6 text-left border border-[#E8E6DF] shadow-xs space-y-5">
                <div className="flex items-center justify-between border-b border-[#F0ECE4] pb-4">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-[#7A837C] font-semibold">
                      Confirmation Code
                    </span>
                    <div className="text-lg font-mono font-bold text-[#8A6B3D]">
                      {confirmationCode}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] tracking-widest uppercase text-[#7A837C] font-semibold">
                      Sanctuary
                    </span>
                    <div className="text-sm font-serif font-medium text-[#1E231F]">
                      {currentRoom.name}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-[#7A837C]">Check-In</span>
                    <p className="font-medium text-[#1E231F] mt-0.5">{bookingState.checkIn} (3:00 PM)</p>
                  </div>
                  <div>
                    <span className="text-[#7A837C]">Check-Out</span>
                    <p className="font-medium text-[#1E231F] mt-0.5">{bookingState.checkOut} (11:00 AM)</p>
                  </div>
                  <div>
                    <span className="text-[#7A837C]">Total Duration</span>
                    <p className="font-medium text-[#1E231F] mt-0.5">{nights} Nights ({bookingState.guests} Guests)</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F0ECE4] flex items-center justify-between text-xs">
                  <span className="text-[#5C645D]">Total Paid / Secured</span>
                  <span className="text-base font-serif font-bold text-[#1E231F]">
                    ${grandTotal}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => window.print()}
                  className="w-full sm:w-auto px-6 py-2.5 border border-[#1E231F] text-xs uppercase tracking-widest text-[#1E231F] hover:bg-[#1E231F] hover:text-white rounded-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Printer size={15} />
                  <span>Print Voucher</span>
                </button>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-8 py-2.5 bg-[#1F3024] text-white text-xs uppercase tracking-widest rounded-xs hover:bg-[#2C4434] transition-colors cursor-pointer"
                >
                  Return to Retreat
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleCompleteReservation} className="space-y-8">
              {/* Sanctuary Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3D]">
                  1. Select Sanctuary
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {RETREAT_ROOMS.map((room) => (
                    <div
                      key={room.id}
                      onClick={() => setBookingState((prev) => ({ ...prev, roomId: room.id }))}
                      className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        bookingState.roomId === room.id
                          ? 'border-[#8A6B3D] bg-white shadow-xs'
                          : 'border-[#E8E6DF] bg-white/60 hover:bg-white hover:border-[#D5D2C9]'
                      }`}
                    >
                      <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2">
                        <img
                          src={room.image}
                          alt={room.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <div className="font-serif text-sm font-medium text-[#1E231F]">
                          {room.name}
                        </div>
                        <div className="text-xs text-[#8A6B3D] mt-0.5">
                          ${room.pricePerNight}/nt
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dates & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-5 rounded-xl border border-[#E8E6DF]">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#7A837C] tracking-wider mb-1.5">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingState.checkIn}
                    onChange={(e) => setBookingState((prev) => ({ ...prev, checkIn: e.target.value }))}
                    className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded-md px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#7A837C] tracking-wider mb-1.5">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingState.checkOut}
                    onChange={(e) => setBookingState((prev) => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded-md px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#7A837C] tracking-wider mb-1.5">
                    Guests (Max {currentRoom.specs.guests})
                  </label>
                  <select
                    value={bookingState.guests}
                    onChange={(e) =>
                      setBookingState((prev) => ({ ...prev, guests: Number(e.target.value) }))
                    }
                    className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded-md px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                  >
                    {[1, 2, 3, 4].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bespoke Retreat Add-ons */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3D]">
                  2. Enhance Your Sanctuary Experience
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {RETREAT_ADDONS.map((addon) => {
                    const isChecked = bookingState.addons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => handleToggleAddon(addon.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start space-x-3 ${
                          isChecked
                            ? 'border-[#8A6B3D] bg-white shadow-xs'
                            : 'border-[#E8E6DF] bg-white/60 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="mt-1 accent-[#8A6B3D]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-xs font-medium text-[#1E231F]">
                            <span>{addon.name}</span>
                            <span className="text-[#8A6B3D] font-semibold">+${addon.price}</span>
                          </div>
                          <p className="text-[11px] text-[#5C645D] font-light mt-0.5">
                            {addon.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Guest Details Form */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3D]">
                  3. Primary Guest Information
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-[#E8E6DF]">
                  <div>
                    <label className="block text-[11px] uppercase text-[#7A837C] font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={bookingState.guestName}
                      onChange={(e) =>
                        setBookingState((prev) => ({ ...prev, guestName: e.target.value }))
                      }
                      className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase text-[#7A837C] font-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vance@retreat.com"
                      value={bookingState.guestEmail}
                      onChange={(e) =>
                        setBookingState((prev) => ({ ...prev, guestEmail: e.target.value }))
                      }
                      className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase text-[#7A837C] font-semibold mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={bookingState.guestPhone}
                      onChange={(e) =>
                        setBookingState((prev) => ({ ...prev, guestPhone: e.target.value }))
                      }
                      className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase text-[#7A837C] font-semibold mb-1">
                      Dietary & Special Notes
                    </label>
                    <input
                      type="text"
                      placeholder="Plant-based, quiet arrival, etc."
                      value={bookingState.specialRequests}
                      onChange={(e) =>
                        setBookingState((prev) => ({ ...prev, specialRequests: e.target.value }))
                      }
                      className="w-full bg-[#F8F7F4] border border-[#D5D2C9] rounded px-3 py-2 text-xs text-[#1E231F] focus:outline-none focus:border-[#8A6B3D]"
                    />
                  </div>
                </div>
              </div>

              {/* Tariff Summary Breakdown */}
              <div className="bg-[#EFECE6] p-5 rounded-xl border border-[#E8E6DF] space-y-3">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#1E231F]">
                  Tariff Summary
                </div>
                <div className="space-y-1.5 text-xs text-[#5C645D]">
                  <div className="flex justify-between">
                    <span>
                      {currentRoom.name} (${currentRoom.pricePerNight} × {nights} {nights === 1 ? 'night' : 'nights'})
                    </span>
                    <span className="text-[#1E231F] font-medium">${roomTotal}</span>
                  </div>

                  {addonsTotal > 0 && (
                    <div className="flex justify-between">
                      <span>Bespoke Inclusions & Spa</span>
                      <span className="text-[#1E231F] font-medium">${addonsTotal}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Wilderness Conservation Levy (5%)</span>
                    <span className="text-[#1E231F] font-medium">${conservationLevy}</span>
                  </div>

                  <div className="pt-2 border-t border-[#D5D2C9] flex justify-between text-sm font-serif text-[#1E231F]">
                    <span>Total Investment</span>
                    <span className="text-lg font-bold text-[#8A6B3D]">${grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#E8E6DF]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 border border-[#D5D2C9] text-xs uppercase tracking-widest text-[#5C645D] hover:bg-white rounded-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="confirm-reservation-btn"
                  type="submit"
                  className="bg-[#1F3024] hover:bg-[#2C4434] text-white px-8 py-3 text-xs uppercase tracking-[0.18em] font-medium rounded-xs shadow-md transition-colors cursor-pointer"
                >
                  Confirm & Reserve (${grandTotal})
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
