"use client";

import Image from "next/image";
import AnimatedSection, { Counter } from "@/components/ui/AnimatedSection";
import { stats, credentials } from "@/lib/data/meals";
import { GraduationCap, Award, Star } from "lucide-react";

const icons = [GraduationCap, Star, Award];

export default function About() {
  return (
    <section id="hakkimda" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-sage/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-60 w-60 rounded-3xl bg-beige/40 blur-2xl" />

      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Hakkımda
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Sağlığınız İçin Buradayım
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-sage" />
        </AnimatedSection>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection delay={0.1}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sage/20 to-beige/40 blur-sm" />
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                  alt="Dyt. Aylin Yılmaz"
                  width={600}
                  height={700}
                  className="h-[500px] w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-sage p-6 text-white shadow-xl">
                <p className="font-display text-3xl font-bold">12+</p>
                <p className="text-sm text-white/80">Yıl Deneyim</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-lg leading-relaxed text-forest/80 dark:text-cream/80">
              Merhaba, ben <strong className="text-forest dark:text-cream">Dyt. Aylin Yılmaz</strong>.
              Hacettepe Üniversitesi Beslenme ve Diyetetik bölümünden mezun olduktan sonra
              klinik beslenme alanında yüksek lisansımı tamamladım.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-forest/80 dark:text-cream/80">
              12 yılı aşkın deneyimimle binlerce danışanıma sağlıklı yaşam yolculuklarında
              eşlik ettim. Her bireyin benzersiz olduğuna inanıyor, bilimsel temelli ve
              kişiye özel beslenme programları hazırlıyorum.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {credentials.map((cred, i) => {
                const Icon = icons[i];
                return (
                  <div
                    key={cred.title}
                    className="group rounded-2xl border border-sage/20 bg-white/60 p-5 backdrop-blur-sm transition-all hover:border-sage/40 hover:shadow-lg hover:-translate-y-1 dark:bg-dark-card/60 dark:border-sage/10"
                  >
                    <Icon className="h-6 w-6 text-sage mb-3" />
                    <h3 className="font-semibold text-forest dark:text-cream text-sm">
                      {cred.title}
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {cred.items.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-forest/70 dark:text-cream/60"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>

        {/* Stats */}
        <AnimatedSection delay={0.3} className="mt-20">
          <div className="grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-sage/10 to-beige/30 p-8 text-center transition-all hover:shadow-xl hover:-translate-y-1 dark:from-sage/5 dark:to-dark-card"
              >
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-sage/10 transition-transform group-hover:scale-150" />
                <p className="font-display text-4xl font-bold text-sage">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-forest/70 dark:text-cream/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
