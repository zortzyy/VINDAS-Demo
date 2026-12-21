import { useEffect, useState, FormEvent } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { PassTier } from '../data/mountainData';

interface BookingModalProps {
  isOpen: boolean;
  tiers: PassTier[];
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
  onClose: () => void;
}

const RENTAL_PRICE_PER_PERSON = 450;

export function BookingModal({
  isOpen,
  tiers,
  selectedTierId,
  onSelectTier,
  onClose,
}: BookingModalProps) {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-02-14');
  const [includeRental, setIncludeRental] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  const activeTier = tiers.find((t) => t.id === selectedTierId) ?? tiers[1];
  const rentalTotal = includeRental ? RENTAL_PRICE_PER_PERSON * guests : 0;
  const totalAmount = activeTier.price * guests + rentalTotal;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setError('');
    setConfirmationId(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Ange ditt för- och efternamn.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ange en giltig e-postadress.');
      return;
    }
    setError('');
    setConfirmationId(`VND-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1633]/75 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-[#F4F8FB] text-[#0B1633] border-t sm:border border-[#0B1633]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#0B1633] px-4 sm:px-6 py-3.5 sm:py-4 text-white">
          <div>
            <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#F8EC3B]">
              Bokningsförfrågan · Demo
            </p>
            <h2 id="booking-modal-title" className="text-lg sm:text-xl font-extrabold tracking-tight">
              Boka ditt fjälläventyr
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Stäng bokningsrutan"
            className="flex h-11 w-11 items-center justify-center text-white hover:bg-[#F8EC3B] hover:text-[#0B1633] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 max-h-[86svh] overflow-y-auto">
          {confirmationId ? (
            <div className="py-5 space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EC3B] text-[#0B1633]">
                <Check className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold tracking-tight">
                  Tack för din förfrågan, {fullName.trim()}
                </h3>
                <p className="text-sm leading-relaxed text-[#0B1633]/80">
                  I denna demoversion görs ingen betalning. Vi visar här hur bekräftelsen ser ut för
                  kunder som bokar via sidan.
                </p>
              </div>
              <div className="border-t border-b border-[#0B1633]/15 py-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#0B1633]/65">Bokningsnummer</span>
                  <span className="font-bold tabular-nums">{confirmationId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0B1633]/65">Pass</span>
                  <span className="font-bold">
                    {guests} × {activeTier.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0B1633]/65">Datum</span>
                  <span className="font-semibold tabular-nums">{date}</span>
                </div>
                {includeRental && (
                  <div className="flex justify-between">
                    <span className="text-[#0B1633]/65">Utrustningshyra</span>
                    <span className="font-semibold tabular-nums">
                      {rentalTotal.toLocaleString('sv-SE')} kr
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-[#0B1633]/10">
                  <span className="font-bold">Beräknad total</span>
                  <span className="font-extrabold tabular-nums">
                    {totalAmount.toLocaleString('sv-SE')} kr
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[44px] py-3.5 px-6 bg-[#0B1633] text-[#F8EC3B] text-sm font-bold hover:bg-[#014984] hover:text-white transition-colors cursor-pointer"
              >
                Tillbaka till VINDÅS
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1633]/70 mb-2">
                  Välj pass
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {tiers.map((tier) => {
                    const isSelected = tier.id === activeTier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectTier(tier.id)}
                        className={`p-3 min-h-[44px] text-left border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0B1633] text-white border-[#0B1633]'
                            : 'bg-white text-[#0B1633] border-[#0B1633]/15 hover:border-[#0B1633]'
                        }`}
                      >
                        <div className="text-sm font-bold leading-tight">{tier.name}</div>
                        <div
                          className={`mt-1 text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#F8EC3B]' : 'text-[#0B1633]/65'
                          }`}
                        >
                          {tier.priceLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label htmlFor="tour-date" className="block text-xs font-bold text-[#0B1633] mb-1.5">
                    Önskat datum
                  </label>
                  <input
                    id="tour-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#0B1633]/20 text-sm text-[#0B1633] tabular-nums focus:outline-none focus:border-[#014984]"
                  />
                </div>

                <div className="flex items-center justify-between border border-[#0B1633]/15 bg-white px-3.5 py-1.5 min-h-[44px]">
                  <div>
                    <div className="text-xs font-bold text-[#0B1633]">Antal deltagare</div>
                    <div className="text-[11px] text-[#0B1633]/60 tabular-nums">Max 8 per grupp</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Minska antal deltagare"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      disabled={guests <= 1}
                      className="flex h-10 w-10 items-center justify-center border border-[#0B1633]/20 text-[#0B1633] hover:bg-[#0B1633] hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-extrabold tabular-nums">
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="Öka antal deltagare"
                      onClick={() => setGuests((g) => Math.min(8, g + 1))}
                      disabled={guests >= 8}
                      className="flex h-10 w-10 items-center justify-center border border-[#0B1633]/20 text-[#0B1633] hover:bg-[#0B1633] hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 border border-[#0B1633]/15 bg-[#E3EFF8]/60 px-4 py-3 cursor-pointer min-h-[44px]">
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeRental}
                    onChange={(e) => setIncludeRental(e.target.checked)}
                    className="h-4 w-4 accent-[#0B1633]"
                  />
                  <span className="text-sm font-semibold text-[#0B1633]">
                    Lägg till hyra av topptursskidor & pjäxor
                  </span>
                </span>
                <span className="text-xs font-bold tabular-nums text-[#0B1633] whitespace-nowrap">
                  +{RENTAL_PRICE_PER_PERSON} kr/pers
                </span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="guest-name" className="block text-xs font-bold text-[#0B1633] mb-1.5">
                    För- och efternamn
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Erik Bergström"
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#0B1633]/20 text-sm text-[#0B1633] placeholder:text-[#0B1633]/40 focus:outline-none focus:border-[#014984]"
                  />
                </div>
                <div>
                  <label htmlFor="guest-email" className="block text-xs font-bold text-[#0B1633] mb-1.5">
                    E-postadress
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="erik@exempel.se"
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#0B1633]/20 text-sm text-[#0B1633] placeholder:text-[#0B1633]/40 focus:outline-none focus:border-[#014984]"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-[#B42318]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#0B1633]/12">
                <div>
                  <div className="text-xs text-[#0B1633]/65">Totalt pris</div>
                  <div className="text-xl sm:text-2xl font-extrabold tabular-nums">
                    {totalAmount.toLocaleString('sv-SE')} kr
                  </div>
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] py-3 px-6 sm:px-7 bg-[#F8EC3B] text-[#0B1633] border border-[#0B1633]/15 text-sm font-extrabold hover:bg-[#0B1633] hover:text-[#F8EC3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Skicka bokning
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
