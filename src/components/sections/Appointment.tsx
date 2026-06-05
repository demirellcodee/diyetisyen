"use client";

import { useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { tr } from "date-fns/locale";
import { format, isBefore, startOfDay, isSunday } from "date-fns";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Calendar, Clock, CheckCircle, MessageCircle } from "lucide-react";
import "react-day-picker/style.css";

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905551234567";

export default function Appointment() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!selectedDate) return;
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    fetch(`/api/appointments/availability?date=${dateStr}`)
      .then((r) => r.json())
      .then(setBookedTimes);
    setSelectedTime("");
  }, [selectedDate]);

  const disabledDays = (date: Date) =>
    isBefore(date, startOfDay(new Date())) || isSunday(date);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setError("Lütfen tarih ve saat seçin");
      return;
    }

    setSubmitting(true);
    setError("");

    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        date: format(selectedDate, "yyyy-MM-dd"),
        time: selectedTime,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      setSuccess(true);
      setForm({ name: "", phone: "", email: "", notes: "" });
      setSelectedDate(undefined);
      setSelectedTime("");
    } else {
      setError(data.error);
    }
    setSubmitting(false);
  };

  const whatsappMessage = encodeURIComponent(
    `Merhaba, ${format(selectedDate || new Date(), "dd.MM.yyyy")} tarihinde saat ${selectedTime} için randevu almak istiyorum.`
  );

  return (
    <section id="randevu" className="relative py-24 bg-beige/30 dark:bg-dark-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Randevu
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Online Randevu Alın
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-forest/70 dark:text-cream/60">
            Uygun gün ve saati seçerek kolayca randevu oluşturabilirsiniz.
          </p>
        </AnimatedSection>

        {success ? (
          <AnimatedSection>
            <div className="mx-auto max-w-md rounded-3xl bg-white p-10 text-center shadow-xl dark:bg-dark-card">
              <CheckCircle className="mx-auto h-16 w-16 text-sage" />
              <h3 className="mt-4 font-display text-2xl font-bold text-forest dark:text-cream">
                Randevunuz Alındı!
              </h3>
              <p className="mt-2 text-forest/70 dark:text-cream/60">
                Onay için en kısa sürede sizinle iletişime geçilecektir.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp ile Onayla
              </a>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 block w-full text-sm text-sage hover:underline"
              >
                Yeni randevu oluştur
              </button>
            </div>
          </AnimatedSection>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            <AnimatedSection delay={0.1}>
              <div className="rounded-3xl bg-white p-6 shadow-lg dark:bg-dark-card">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-sage" />
                  <h3 className="font-semibold text-forest dark:text-cream">
                    Tarih Seçin
                  </h3>
                </div>
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={disabledDays}
                  locale={tr}
                  className="mx-auto !font-sans"
                  modifiersClassNames={{
                    selected: "!bg-sage !text-white rounded-xl",
                    today: "font-bold text-sage",
                  }}
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl bg-white p-6 shadow-lg dark:bg-dark-card">
                {selectedDate && (
                  <>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="h-5 w-5 text-sage" />
                      <h3 className="font-semibold text-forest dark:text-cream">
                        Saat Seçin — {format(selectedDate, "d MMMM yyyy", { locale: tr })}
                      </h3>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 mb-6">
                      {timeSlots.map((time) => {
                        const isBooked = bookedTimes.includes(time);
                        return (
                          <button
                            key={time}
                            disabled={isBooked}
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-xl py-2.5 text-sm font-medium transition-all ${
                              isBooked
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-dark-bg"
                                : selectedTime === time
                                ? "bg-sage text-white shadow-md"
                                : "bg-cream text-forest hover:bg-sage/10 dark:bg-dark-bg dark:text-cream"
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Ad Soyad *"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg"
                  />
                  <input
                    type="tel"
                    placeholder="Telefon *"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg"
                  />
                  <input
                    type="email"
                    placeholder="E-posta *"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg"
                  />
                  <textarea
                    placeholder="Not (opsiyonel)"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg"
                  />
                  {error && <p className="text-sm text-red-500">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-sage py-3.5 text-sm font-semibold text-white transition-all hover:bg-sage-dark disabled:opacity-50"
                  >
                    {submitting ? "Gönderiliyor..." : "Randevu Oluştur"}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        )}
      </div>
    </section>
  );
}
