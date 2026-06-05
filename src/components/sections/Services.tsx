"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { services } from "@/lib/data/meals";
import {
  Scale,
  TrendingUp,
  Dumbbell,
  Building2,
  Heart,
  Monitor,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  scale: Scale,
  "trending-up": TrendingUp,
  dumbbell: Dumbbell,
  building: Building2,
  heart: Heart,
  monitor: Monitor,
};

export default function Services() {
  return (
    <section id="hizmetler" className="relative py-24 bg-beige/30 dark:bg-dark-card/30">
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-sage/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Hizmetler
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Size Özel Beslenme Hizmetleri
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-forest/70 dark:text-cream/60">
            Her bireyin ihtiyaçları farklıdır. Size en uygun programı birlikte belirleyelim.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 dark:bg-dark-card">
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sage/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-sage/10" />
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage/10 text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold text-forest dark:text-cream">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-forest/70 dark:text-cream/60">
                      {service.description}
                    </p>
                    <a
                      href="#randevu"
                      className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-sage transition-all group-hover:gap-2"
                    >
                      Randevu Al
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
