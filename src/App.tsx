import { FormEvent, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Users,
  X,
} from 'lucide-react';
import {
  FAQ_ENTRIES,
  FIKA_IMAGE,
  HERO_ALPINE_IMAGE,
  LEVEL_FILTERS,
  PASS_TIERS,
  RIDGE_IMAGE,
  SAUNA_IMAGE,
  SNOW_CONDITIONS,
  TOURS,
  TourLevel,
} from './data/mountainData';
import { SafeImage } from './components/SafeImage';
import { BookingModal } from './components/BookingModal';
import { CookieBanner } from './components/CookieBanner';
import { SnowSprayCanvas } from './components/SnowSprayCanvas';
import { useParallax } from './hooks/useParallax';

const NAV_LINKS = [
  { href: '#turer', label: 'Turer' },
  { href: '#stuga', label: 'Fjällstuga' },
  { href: '#vader', label: 'Väder' },
  { href: '#priser', label: 'Priser' },
];

export function App() {
  useParallax();

  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<TourLevel>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ENTRIES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<string>('dagspass');
  const [reportEmail, setReportEmail] = useState('');
  const [reportStatus, setReportStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const filteredTours =
    selectedLevel === 'all'
      ? TOURS
      : TOURS.filter((tour) => tour.level === selectedLevel);

  const openBooking = (tierId = 'dagspass') => {
    setSelectedTierId(tierId);
    setBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reportEmail.trim())) {
      setReportStatus('error');
      return;
    }
    setReportStatus('success');
    setReportEmail('');
  };

  return (
    <div className="min-h-screen bg-[#F4F8FB] text-[#0B1633] flex flex-col">
      {/* Subtle sun-yellow scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-[#F8EC3B] scroll-progress-bar"
      />

      <main id="topp" className="flex-1">
        {/* STICKY HERO DESCENT TRACK — Smoothly damped S-turn downhill glide & realistic powder spray */}
        <div
          ref={heroTrackRef}
          data-hero-track
          className="relative h-[195svh] sm:h-[210vh] w-full bg-[#014984]"
        >
          <section className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#014984]">
            {/* Layer 1 (Back): Skier carves an S-turn diagonally down-left along the slope */}
            <div className="absolute inset-x-0 top-[92px] bottom-0 sm:top-0 overflow-hidden">
              <div data-skier-carve className="h-full w-full parallax-skier-carve">
                <SafeImage
                  src={HERO_ALPINE_IMAGE}
                  alt="Skidåkare i gul jacka på en solbelyst puderkam i svenska fjällen mot klarblå vinterhimmel"
                  className="h-full w-full object-cover object-[58%_48%] sm:object-[56%_52%]"
                  fallbackTitle="VINDÅS Funäsdalen"
                />
              </div>
              {/* Seamless cobalt fade at the top edge of the mobile photo */}
              <div className="pointer-events-none sm:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#014984] via-[#014984]/60 to-transparent" />
            </div>

            {/* Subtle top & bottom gradient scrims for crisp contrast without muting the sky */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#013666]/60 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B1633]/58 via-[#0B1633]/18 to-transparent" />

            {/* Live Canvas 2D realistic powder spray erupting behind the ski edges */}
            <SnowSprayCanvas trackRef={heroTrackRef} />

            {/* Layer 2 (Mid): Opposing up-right drift amplifies downhill velocity */}
            <div
              data-hero-type
              className="pointer-events-none absolute inset-0 z-[12] parallax-hero-type"
            >
            {/* TABLET & DESKTOP SVG: Full-width meet scaling so wave & TOPPTUR never clip */}
            <svg
              className="hidden sm:block absolute inset-x-0 top-[46px] lg:top-[30px] w-full anim-alpine-rise"
              viewBox="0 0 1440 280"
              preserveAspectRatio="xMidYMin meet"
              aria-hidden="true"
            >
            <defs>
              <clipPath id="snowWaveClip">
                <path d="M 835 224 C 1005 138, 1210 66, 1450 28 L 1460 28 L 1460 154 C 1275 206, 1135 246, 985 264 C 912 272, 852 256, 835 224 Z" />
              </clipPath>
            </defs>

            {/* Crisp diagonal snow wave strictly in upper-right behind UR */}
            <path
              d="M 835 224 C 1005 138, 1210 66, 1450 28 L 1460 28 L 1460 154 C 1275 206, 1135 246, 985 264 C 912 272, 852 256, 835 224 Z"
              fill="#F4F8FB"
              fillOpacity="0.96"
            />

            {/* Sun-yellow display wordmark over cobalt sky */}
            <text
              x="720"
              y="208"
              textAnchor="middle"
              fill="#F8EC3B"
              fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
              fontWeight="900"
              fontSize="215"
              letterSpacing="2"
            >
              TOPPTUR
            </text>

            {/* Clipped midnight-navy letters inside the white diagonal wave */}
            <g clipPath="url(#snowWaveClip)">
              <text
                x="720"
                y="208"
                textAnchor="middle"
                fill="#0B1633"
                fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
                fontWeight="900"
                fontSize="215"
                letterSpacing="2"
              >
                TOPPTUR
              </text>
            </g>
          </svg>

          {/* MOBILE SVG: Edge-to-edge unclipped wave & TOPPTUR across 320px–639px phones */}
          <svg
            className="pointer-events-none sm:hidden absolute inset-x-0 top-[56px] w-full anim-alpine-rise"
            viewBox="0 0 600 205"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="snowWaveClipMobile">
                <path d="M 358 176 C 432 114, 512 62, 608 24 L 612 24 L 612 126 C 538 160, 474 186, 412 196 C 382 200, 365 191, 358 176 Z" />
              </clipPath>
            </defs>

            <path
              d="M 358 176 C 432 114, 512 62, 608 24 L 612 24 L 612 126 C 538 160, 474 186, 412 196 C 382 200, 365 191, 358 176 Z"
              fill="#F4F8FB"
              fillOpacity="0.96"
            />

            <text
              x="300"
              y="162"
              textAnchor="middle"
              fill="#F8EC3B"
              fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
              fontWeight="900"
              fontSize="168"
              letterSpacing="1"
            >
              TOPPTUR
            </text>

              <g clipPath="url(#snowWaveClipMobile)">
                <text
                  x="300"
                  y="162"
                  textAnchor="middle"
                  fill="#0B1633"
                  fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
                  fontWeight="900"
                  fontSize="168"
                  letterSpacing="1"
                >
                  TOPPTUR
                </text>
              </g>
            </svg>
          </div>

          {/* Accessible heading for screen readers */}
          <h1 className="sr-only">VINDÅS — Guidade toppturer och fjällbastu i Funäsdalen</h1>

          {/* Header Navigation (3-zone single line) */}
          <header className="relative z-30 mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
            <a
              href="#topp"
              className="font-alpine-display text-[23px] sm:text-[26px] font-black tracking-[0.06em] uppercase text-white whitespace-nowrap shrink-0"
            >
              VINDÅS
            </a>

            <nav aria-label="Huvudmeny" className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-white/95 hover:text-[#F8EC3B] transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => openBooking('dagspass')}
                className="inline-flex min-h-[40px] sm:min-h-[42px] items-center gap-1.5 bg-[#F8EC3B] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0B1633] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Boka tur
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
                aria-expanded={mobileMenuOpen}
                className="flex md:hidden h-10 w-10 items-center justify-center text-white bg-[#0B1633]/45 backdrop-blur-xs hover:bg-[#0B1633]/75 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </header>

            {/* Layer 3 (Front): Bottom anchors stay crisp above the snow spray canvas */}
            <div
              data-hero-front
              className="absolute inset-x-0 bottom-0 z-20 parallax-hero-front"
            >
              <div className="mx-auto flex max-w-6xl items-end justify-between gap-3 sm:gap-4 px-4 pb-10 sm:px-8 sm:pb-9">
                <div className="min-w-0 flex-1 space-y-1 sm:space-y-1.5 anim-alpine-delay">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] text-[#F8EC3B]">
                    Funäsdalen · Härjedalen
                  </p>
                  <p className="text-[15px] sm:text-xl font-extrabold leading-tight text-white">
                    Nypudrad snö · <span className="tabular-nums whitespace-nowrap">DEC — APR</span>
                  </p>
                  <a
                    href="#turer"
                    className="inline-flex items-center gap-1.5 pt-0.5 text-xs sm:text-sm font-bold text-white underline underline-offset-4 decoration-[#F8EC3B]/80 hover:text-[#F8EC3B] transition-colors"
                  >
                    Utforska våra turer
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Scroll cue inviting the user to trigger the skier descent & snow spray */}
                <div className="pointer-events-none hidden sm:flex flex-col items-center gap-1 pb-2 text-white/90 scroll-cue-fade">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap">
                    Scrolla för att åka
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#F8EC3B] anim-cue-bob" />
                </div>

                <div className="flex items-end gap-4 sm:gap-5 shrink-0">
                  <div className="hidden md:block text-right text-white pb-2 anim-alpine-delay">
                    <div className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">
                      Skarsfjället
                    </div>
                    <div className="text-sm font-extrabold tabular-nums">
                      1 290 m ö.h. · 148 cm snö
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBooking('dagspass')}
                    className="flex h-[76px] w-[76px] sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full bg-[#F8EC3B] text-[#0B1633] shadow-lg hover:scale-105 hover:bg-white transition-transform cursor-pointer anim-alpine-stamp shrink-0"
                    aria-label="Boka dagspass"
                  >
                    <span className="font-alpine-display text-[16px] sm:text-[21px] font-black uppercase leading-none tracking-wide">
                      Dagspass
                    </span>
                    <span className="mt-1 text-[10px] sm:text-[11px] font-bold tabular-nums leading-none">
                      1 690 kr
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Compact mobile scroll cue centered gently near the bottom */}
            <div className="pointer-events-none sm:hidden absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-1 text-white/90 scroll-cue-fade">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em]">
                Scrolla ner
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#F8EC3B] anim-cue-bob" />
            </div>
          </section>
        </div>

        {/* Fixed Mobile Drawer Menu (never clipped by hero overflow-hidden) */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <button
              type="button"
              aria-label="Stäng meny"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#0B1633]/55 backdrop-blur-xs cursor-default"
            />
            <div className="relative z-10 mx-4 mt-[60px] bg-[#0B1633] text-white border border-white/15 shadow-2xl">
              <nav aria-label="Mobilmeny" className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-5 py-4 text-base font-bold hover:bg-[#014984] hover:text-[#F8EC3B] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="p-4">
                  <button
                    type="button"
                    onClick={() => openBooking('dagspass')}
                    className="w-full min-h-[46px] bg-[#F8EC3B] px-5 py-3 text-sm font-extrabold text-[#0B1633] hover:bg-white transition-colors cursor-pointer"
                  >
                    Boka dagspass
                  </button>
                </div>
              </nav>
            </div>
          </div>
        )}

        {/* SNOW CONDITIONS STRIP */}
        <section id="vader" className="bg-[#0B1633] text-white border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 py-4 sm:py-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-4">
              {SNOW_CONDITIONS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'lg:border-l lg:border-white/12 lg:pl-5' : ''}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-lg sm:text-xl font-extrabold text-[#F8EC3B] tabular-nums leading-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs text-white/75 leading-snug">{metric.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GUIDED TOURS */}
        <section id="turer" data-parallax-section className="bg-[#F4F8FB] py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div
              data-reveal
              className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#0B1633]/12"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#014984]">
                  Säsong 2025/26
                </p>
                <h2 className="font-alpine-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#0B1633] leading-[0.95]">
                  Guidade toppturer
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filtrera turer efter nivå"
                className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
              >
                {LEVEL_FILTERS.map((filter) => {
                  const isActive = selectedLevel === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedLevel(filter.id)}
                      className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0B1633] text-[#F8EC3B] border-[#0B1633]'
                          : 'bg-white text-[#0B1633] border-[#0B1633]/15 hover:border-[#0B1633]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredTours.map((tour) => (
                <article
                  key={tour.id}
                  className="flex flex-col bg-white border border-[#0B1633]/12 overflow-hidden group"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1633]">
                    <div className="h-full w-full parallax-card-img">
                      <SafeImage
                        src={tour.image}
                        alt={tour.imageAlt}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackTitle={tour.name}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-extrabold tracking-tight text-[#0B1633]">
                        {tour.name}
                      </h3>
                      <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#014984] shrink-0">
                        {tour.levelLabel}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#0B1633]/75">
                      {tour.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-[#0B1633]/80 border-t border-b border-[#0B1633]/10 py-3">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#014984]" />
                        {tour.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Mountain className="h-3.5 w-3.5 text-[#014984]" />
                        {tour.elevation}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Users className="h-3.5 w-3.5 text-[#014984]" />
                        {tour.groupSize}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#0B1633]/80 flex-1">
                      {tour.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#014984]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-[#0B1633]/10">
                      <div>
                        <span className="block text-[11px] font-semibold text-[#0B1633]/60">
                          Från
                        </span>
                        <span className="text-lg font-extrabold text-[#0B1633] tabular-nums">
                          {tour.priceLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking(
                            tour.level === 'nyborjare'
                              ? 'halvdag'
                              : tour.level === 'erfaren'
                                ? 'fjallhelg'
                                : 'dagspass'
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#0B1633] px-5 py-2 text-xs sm:text-sm font-bold text-[#F8EC3B] hover:bg-[#014984] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Boka
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CABIN & SAUNA EDITORIAL SPLIT (Counter-Parallax) */}
        <section
          id="stuga"
          data-parallax-section
          className="bg-[#E3EFF8] py-14 md:py-20 border-t border-[#0B1633]/10 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-7 aspect-[4/5] overflow-hidden bg-[#0B1633] parallax-drift-down">
                <SafeImage
                  src={SAUNA_IMAGE}
                  alt="Vedeldad träbastu och badtunna med ångande vatten vid frusen fjällsjö"
                  className="h-full w-full object-cover"
                  fallbackTitle="Fjällbastu vid sjön"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4 parallax-drift-up">
                <div className="aspect-[4/5] overflow-hidden bg-[#0B1633]">
                  <SafeImage
                    src={FIKA_IMAGE}
                    alt="Varm fjällstuga med kaffe och nybakade bullar efter en dag i snön"
                    className="h-full w-full object-cover"
                    fallbackTitle="Fjällfika i stugan"
                  />
                </div>
                <div className="flex-1 bg-[#0B1633] text-white p-3.5 sm:p-4 flex flex-col justify-end">
                  <div className="font-alpine-display text-3xl sm:text-4xl font-black text-[#F8EC3B] leading-none tabular-nums">
                    85 °C
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white/80">
                    Vedeldad bastu efter sista åket
                  </div>
                </div>
              </div>
            </div>

            <div data-reveal className="reveal-up lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#014984]">
                Efter dagens sista åk
              </p>
              <h2 className="font-alpine-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#0B1633] leading-[0.95]">
                Fjällstuga, bastu & nykokt kaffe
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#0B1633]/80 max-w-xl">
                När pjäxorna klickas ur väntar vår timmerstuga med utsikt över Funäsdalssjön.
                Värm upp i den vedeldade cederbastun, ta ett dopp i badtunnan och dela dagens
                bästa linjer över nybakade bullar och lokala råvaror.
              </p>

              <div className="grid grid-cols-2 gap-6 py-4 border-t border-b border-[#0B1633]/15 max-w-md">
                <div>
                  <div className="font-alpine-display text-3xl sm:text-4xl font-black text-[#0B1633] tabular-nums leading-none">
                    12 bäddar
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#0B1633]/70">
                    Lugna tvåbäddsstugor
                  </div>
                </div>
                <div>
                  <div className="font-alpine-display text-3xl sm:text-4xl font-black text-[#0B1633] tabular-nums leading-none">
                    5 min
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#0B1633]/70">
                    Från bussen i Funäsdalen
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking('fjallhelg')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#0B1633] px-6 py-3 text-sm font-bold text-[#F8EC3B] hover:bg-[#014984] hover:text-white transition-colors cursor-pointer"
              >
                Boka fjällhelg med bastu
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* FULL-BLEED PARALLAX RIDGE BAND */}
        <section
          data-parallax-section
          aria-label="Skarsfjället panorama"
          className="relative h-[240px] sm:h-[300px] lg:h-[360px] w-full overflow-hidden bg-[#0B1633]"
        >
          <div className="absolute inset-0 parallax-band-img">
            <SafeImage
              src={RIDGE_IMAGE}
              alt="Skidåkare på stighudar längs en solbelyst kam i Funäsdalsfjällen"
              className="h-full w-full object-cover object-center"
              fallbackTitle="Skarsfjällets Kam"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1633]/72 via-[#0B1633]/32 to-[#0B1633]/35" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
            <div data-reveal className="reveal-up space-y-2">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#F8EC3B]">
                Små grupper · Stora fjäll
              </p>
              <p className="font-alpine-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.92]">
                Orörd snö · <span className="tabular-nums">1 290 m ö.h.</span>
              </p>
            </div>
          </div>
        </section>

        {/* PRICING TIERS */}
        <section id="priser" className="bg-[#014984] text-white py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div data-reveal className="reveal-up max-w-xl space-y-2 pb-8 border-b border-white/15">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#F8EC3B]">
                Enkla paket utan krångel
              </p>
              <h2 className="font-alpine-display text-4xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95]">
                Välj ditt fjällpass
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {PASS_TIERS.map((tier) => {
                const isFeatured = Boolean(tier.featured);
                return (
                  <div
                    key={tier.id}
                    className={`flex flex-col p-5 sm:p-6 border ${
                      isFeatured
                        ? 'bg-[#F8EC3B] text-[#0B1633] border-[#F8EC3B]'
                        : 'bg-[#0B1633]/35 text-white border-white/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-extrabold tracking-tight">{tier.name}</h3>
                      {isFeatured && (
                        <span className="text-[11px] font-black uppercase tracking-[0.08em] text-[#0B1633]">
                          Populärast
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <div className="font-alpine-display text-5xl font-black leading-none tabular-nums">
                        {tier.priceLabel}
                      </div>
                      <div
                        className={`mt-1.5 text-xs font-semibold ${
                          isFeatured ? 'text-[#0B1633]/75' : 'text-white/75'
                        }`}
                      >
                        {tier.period}
                      </div>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isFeatured ? 'text-[#0B1633]/85' : 'text-white/85'
                      }`}
                    >
                      {tier.summary}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 text-sm flex-1 border-t pt-4 ${
                        isFeatured ? 'border-[#0B1633]/15' : 'border-white/15'
                      }`}
                    >
                      {tier.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                              isFeatured ? 'bg-[#0B1633]' : 'bg-[#F8EC3B]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-4 text-xs font-medium ${
                        isFeatured ? 'text-[#0B1633]/70' : 'text-white/70'
                      }`}
                    >
                      {tier.note}
                    </p>

                    <button
                      type="button"
                      onClick={() => openBooking(tier.id)}
                      className={`mt-5 w-full min-h-[44px] px-5 py-3 text-sm font-extrabold transition-colors cursor-pointer ${
                        isFeatured
                          ? 'bg-[#0B1633] text-[#F8EC3B] hover:bg-[#014984] hover:text-white'
                          : 'bg-[#F8EC3B] text-[#0B1633] hover:bg-white'
                      }`}
                    >
                      Boka {tier.name.toLowerCase()}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ & SNOW REPORT */}
        <section id="kontakt" className="bg-[#F4F8FB] py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#014984]">
                Bra att veta
              </p>
              <h2 className="mt-1.5 font-alpine-display text-4xl font-black uppercase tracking-tight text-[#0B1633] leading-[0.95]">
                Vanliga frågor
              </h2>

              <div className="mt-6 border-t border-[#0B1633]/15 divide-y divide-[#0B1633]/15">
                {FAQ_ENTRIES.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-sm sm:text-base font-bold text-[#0B1633] hover:text-[#014984] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#014984] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 pr-6 text-sm leading-relaxed text-[#0B1633]/75">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#0B1633]/15 p-5 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#014984]">
                    Snörapport varje fredag
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B1633]">
                    Få veckans snöläge & lediga turer
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B1633]/75">
                    Vi skickar ett kort mejl med vind, temperatur och bästa åken inför helgen.
                  </p>
                </div>

                <form onSubmit={handleReportSubmit} className="space-y-3" noValidate>
                  <div>
                    <label htmlFor="report-email" className="sr-only">
                      Din e-postadress
                    </label>
                    <input
                      id="report-email"
                      type="email"
                      value={reportEmail}
                      onChange={(e) => {
                        setReportEmail(e.target.value);
                        if (reportStatus !== 'idle') setReportStatus('idle');
                      }}
                      placeholder="namn@exempel.se"
                      className="w-full min-h-[44px] px-4 py-2.5 bg-[#F4F8FB] border border-[#0B1633]/20 text-sm text-[#0B1633] placeholder:text-[#0B1633]/45 focus:outline-none focus:border-[#014984]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[44px] bg-[#0B1633] px-5 py-3 text-sm font-extrabold text-[#F8EC3B] hover:bg-[#014984] hover:text-white transition-colors cursor-pointer"
                  >
                    Prenumerera på snörapport
                  </button>
                  {reportStatus === 'error' && (
                    <p role="alert" className="text-xs font-bold text-[#B42318]">
                      Ange en giltig e-postadress.
                    </p>
                  )}
                  {reportStatus === 'success' && (
                    <p role="status" className="text-xs font-bold text-[#014984]">
                      Tack! Nästa snörapport skickas på fredag morgon.
                    </p>
                  )}
                </form>

                <div className="pt-4 border-t border-[#0B1633]/12 space-y-2 text-xs font-semibold text-[#0B1633]/80">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#014984] shrink-0" />
                    <span>Fjällvägen 12, 846 72 Funäsdalen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#014984] shrink-0" />
                    <a href="mailto:hej@vindasfjall.se" className="hover:text-[#014984]">
                      hej@vindasfjall.se
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#0B1633] text-white py-8 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <a
              href="#topp"
              className="font-alpine-display text-2xl font-black tracking-[0.06em] uppercase text-white"
            >
              VINDÅS
            </a>
            <span className="text-xs text-white/60">
              © 2026 VINDÅS Fjällguider AB · Demo
            </span>
          </div>
          <nav aria-label="Sidfot" className="flex flex-wrap items-center gap-5 text-xs font-semibold text-white/75">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F8EC3B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setCookieSettingsOpen(true)}
              className="hover:text-[#F8EC3B] transition-colors cursor-pointer"
            >
              Cookies
            </button>
          </nav>
        </div>
      </footer>

      <CookieBanner
        forceOpen={cookieSettingsOpen}
        onCloseForce={() => setCookieSettingsOpen(false)}
      />

      <BookingModal
        isOpen={bookingOpen}
        tiers={PASS_TIERS}
        selectedTierId={selectedTierId}
        onSelectTier={setSelectedTierId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
