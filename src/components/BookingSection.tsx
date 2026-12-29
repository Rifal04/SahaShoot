import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import type { Lang } from '../types';
import { UI_COPY } from '../data/content';
import { useCms } from '../context/CmsContext';
import { formatExactPrice, formatPrice, localizedDate } from '../utils/format';
import type { AlertTone, ConfirmDialogOptions } from './ConfirmDialog';

interface BookingSectionProps {
  lang: Lang;
  currency: 'IDR' | 'USD';
  selectedPackageId: string;
  onPackageChange: (pkgId: string) => void;
  prefillNote: string;
  onToast: (msg: string, tone?: AlertTone) => void;
  onConfirm: (opts: ConfirmDialogOptions) => void;
}

interface SubmittedRecord {
  refId: string;
  name: string;
  email: string;
  date: string;
  location: string;
  packageName: string;
  total: string;
}

export function BookingSection({
  lang,
  currency,
  selectedPackageId,
  onPackageChange,
  prefillNote,
  onToast,
  onConfirm,
}: BookingSectionProps) {
  const t = UI_COPY[lang].booking;
  const { content, addInquiry } = useCms();
  const s = content.settings;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  const activePackage =
    content.packages.find((p) => p.id === selectedPackageId) ?? content.packages[0];

  const addonsTotalIdr = selectedAddons.reduce((sum, id) => {
    const found = content.addOns.find((a) => a.id === id);
    return sum + (found?.priceIdr ?? 0);
  }, 0);

  const addonsTotalUsd = selectedAddons.reduce((sum, id) => {
    const found = content.addOns.find((a) => a.id === id);
    return sum + (found?.priceUsd ?? 0);
  }, 0);

  const grandTotalIdr = (activePackage?.priceIdr ?? 0) + addonsTotalIdr;
  const grandTotalUsd = (activePackage?.priceUsd ?? 0) + addonsTotalUsd;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const commitBooking = () => {
    const code = `SS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const addonNames = selectedAddons
      .map((id) => content.addOns.find((a) => a.id === id)?.name[lang])
      .filter((x): x is string => Boolean(x));
    const formattedTotal = formatExactPrice(grandTotalIdr, grandTotalUsd, currency);
    const record: SubmittedRecord = {
      refId: code,
      name: name.trim(),
      email: email.trim(),
      date,
      location: location.trim() || 'Bandung / TBD',
      packageName: activePackage ? activePackage.name[lang] : 'Custom Package',
      total: formattedTotal,
    };
    addInquiry({
      refId: code,
      name: record.name,
      email: record.email,
      phone: phone.trim(),
      date: record.date,
      location: record.location,
      packageId: activePackage?.id ?? '',
      packageName: record.packageName,
      addons: addonNames,
      currency,
      totalAmount: currency === 'IDR' ? grandTotalIdr : grandTotalUsd,
      totalFormatted: formattedTotal,
      notes: notes.trim(),
    });
    setSubmitted(record);
    onToast(
      lang === 'id'
        ? `Pesanan ${code} berhasil dikirim! Tim kami akan segera menghubungi Anda.`
        : `Inquiry ${code} submitted! Our producer will reach out within 48 hours.`,
      'success',
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date.trim()) {
      setError(t.validationError);
      onToast(t.validationError, 'warning');
      return;
    }
    setError('');
    const formattedTotal = formatExactPrice(grandTotalIdr, grandTotalUsd, currency);
    const addonNames = selectedAddons
      .map((id) => content.addOns.find((a) => a.id === id)?.name[lang])
      .filter((x): x is string => Boolean(x));

    onConfirm({
      title: lang === 'id' ? 'Konfirmasi Pemesanan Sesi' : 'Confirm Booking Inquiry',
      message:
        lang === 'id'
          ? 'Pastikan data rencana sesi kamu sudah benar sebelum dikirim ke produser kami.'
          : 'Please double-check your booking details before sending to our producer.',
      tone: 'info',
      details: [
        { label: t.nameLabel, value: name.trim() },
        { label: t.dateLabel, value: localizedDate(date, lang) },
        { label: t.locationLabel, value: location.trim() || 'Bandung / TBD' },
        { label: t.serviceLabel, value: activePackage ? activePackage.name[lang] : 'Custom' },
        ...(addonNames.length > 0
          ? [{ label: t.addonsLabel, value: addonNames.join(', ') }]
          : []),
        { label: t.estimateTotal, value: formattedTotal },
      ],
      cancelLabel: lang === 'id' ? 'Kembali Edit' : 'Edit Details',
      confirmLabel: lang === 'id' ? 'Ya, Kirim Pesanan' : 'Yes, Submit Inquiry',
      onConfirm: commitBooking,
    });
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setLocation('');
    setNotes('');
    setSelectedAddons([]);
  };

  const effectiveNotesPlaceholder = prefillNote || t.notesPlaceholder;

  return (
    <section
      id="booking"
      className="relative border-t border-white/[0.08] bg-[#101014] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Live Estimate Summary */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A373]">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F3EE]">
                {t.title}
              </h2>
              <p className="mt-4 text-[15px] font-light leading-[1.7] text-[#A3A09A]">
                {t.subtitle}
              </p>

              {/* Live Estimator Box */}
              <div className="mt-10 rounded-2xl border border-[#D4A373]/30 bg-[#0B0B0D]/80 p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D4A373]">
                  {t.estimateTitle}
                </p>

                <div className="mt-5 space-y-3 text-[14px]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A3A09A]">{t.estimateBase}</span>
                    <span className="font-medium text-[#F5F3EE]">{activePackage.name[lang]}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 font-mono text-[12.5px]">
                    <span className="text-[#7D7A74]">{activePackage.tier[lang]}</span>
                    <span className="text-[#CFCBC3]">
                      {formatExactPrice(activePackage.priceIdr, activePackage.priceUsd, currency)}
                    </span>
                  </div>

                  {selectedAddons.length > 0 && (
                    <div className="border-t border-white/[0.08] pt-3 space-y-2">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-[#A3A09A]">
                          {t.estimateAddons} ({selectedAddons.length})
                        </span>
                        <span className="font-mono text-[#CFCBC3]">
                          {formatExactPrice(addonsTotalIdr, addonsTotalUsd, currency)}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-white/[0.12] pt-4">
                    <span className="text-[14px] text-[#CFCBC3]">{t.estimateTotal}</span>
                    <span className="font-serif text-[32px] leading-none text-[#E2B68A]">
                      {formatExactPrice(grandTotalIdr, grandTotalUsd, currency)}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[11.5px] leading-[1.6] text-[#7D7A74]">
                  {t.estimateNote}
                </p>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="space-y-3 border-t border-white/[0.08] pt-6 font-mono text-[12px] text-[#A3A09A]">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D4A373]" />
                <span>{s.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#D4A373]" />
                <span>{s.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-[#D4A373]" />
                <span>{s.hours[lang]}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form / Success Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#131317] p-6 sm:p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center animate-fade-up">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl text-[#F5F3EE]">{t.successTitle}</h3>
                  <p className="mt-3 max-w-md text-[14.5px] font-light leading-[1.7] text-[#A3A09A]">
                    {t.successDesc}
                  </p>

                  <div className="mt-8 w-full max-w-md space-y-2.5 rounded-xl border border-white/[0.09] bg-[#0B0B0D] p-5 text-left font-mono text-[12px]">
                    <div className="flex justify-between gap-4 border-b border-white/[0.08] pb-2.5">
                      <span className="text-[#7D7A74]">{t.successRef}</span>
                      <span className="text-[#E2B68A]">{submitted.refId}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#7D7A74]">{t.nameLabel}</span>
                      <span className="text-[#F5F3EE]">{submitted.name}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#7D7A74]">{t.dateLabel}</span>
                      <span className="text-[#F5F3EE]">{localizedDate(submitted.date, lang)}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#7D7A74]">{t.serviceLabel}</span>
                      <span className="text-[#F5F3EE]">{submitted.packageName}</span>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-white/[0.08] pt-2.5">
                      <span className="text-[#7D7A74]">{t.estimateTotal}</span>
                      <span className="text-[#E2B68A]">{submitted.total}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 rounded-full border border-white/[0.16] px-6 py-2.5 text-[13px] text-[#F5F3EE] transition-colors hover:border-[#D4A373] hover:text-[#E2B68A] cursor-pointer"
                  >
                    {t.newBookingBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.nameLabel} <span className="text-[#D4A373]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.emailLabel} <span className="text-[#D4A373]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
                      />
                    </div>
                  </div>

                  {/* Phone & Date */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.dateLabel} <span className="text-[#D4A373]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] outline-none transition-colors focus:border-[#D4A373]"
                      />
                    </div>
                  </div>

                  {/* Location & Package */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-location"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.locationLabel}
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#6B6862]" />
                        <input
                          id="booking-location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder={t.locationPlaceholder}
                          className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] py-3 pr-4 pl-10 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="booking-package"
                        className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                      >
                        {t.serviceLabel}
                      </label>
                      <select
                        id="booking-package"
                        value={selectedPackageId}
                        onChange={(e) => onPackageChange(e.target.value)}
                        className="w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] outline-none transition-colors focus:border-[#D4A373]"
                      >
                        {content.packages.map((pkg) => (
                          <option key={pkg.id} value={pkg.id} className="bg-[#0B0B0D]">
                            {pkg.name[lang]} ({formatPrice(pkg.priceIdr, pkg.priceUsd, currency)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Add-ons checkboxes */}
                  <div>
                    <p className="mb-3 text-[12.5px] font-medium text-[#CFCBC3]">
                      {t.addonsLabel}
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {content.addOns.map((addon) => {
                        const checked = selectedAddons.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-[12.5px] transition-all ${
                              checked
                                ? 'border-[#D4A373]/70 bg-[#D4A373]/10 text-[#F5F3EE]'
                                : 'border-white/[0.08] bg-[#0B0B0D]/70 text-[#A3A09A] hover:border-white/[0.2]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddon(addon.id)}
                                className="h-3.5 w-3.5 accent-[#D4A373]"
                              />
                              <span>{addon.name[lang]}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[#D4A373]">
                              +{formatPrice(addon.priceIdr, addon.priceUsd, currency)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-2 block text-[12.5px] font-medium text-[#CFCBC3]"
                    >
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={effectiveNotesPlaceholder}
                      className="w-full resize-none rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-4 py-3 text-[14px] text-[#F5F3EE] placeholder-[#5F5C57] outline-none transition-colors focus:border-[#D4A373]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-[13px] text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4A373] px-6 py-3.5 text-[13.5px] font-medium text-[#0B0B0D] transition-all duration-200 hover:bg-[#E2B68A] active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    {t.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
