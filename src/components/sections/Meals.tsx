"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { meals, mealCategories, type MealCategory } from "@/lib/data/meals";
import { Flame } from "lucide-react";

export default function Meals() {
  const [filter, setFilter] = useState<MealCategory | "all">("all");

  const filtered =
    filter === "all" ? meals : meals.filter((m) => m.category === filter);

  return (
    <section id="ogunler" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-3xl bg-beige/50 blur-3xl rotate-12" />

      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Sağlıklı Öğünler
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Lezzetli & Dengeli Tarifler
          </h2>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection delay={0.1} className="mb-10 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-sage text-white shadow-lg shadow-sage/30"
                : "bg-white text-forest/70 hover:bg-sage/10 dark:bg-dark-card dark:text-cream/70"
            }`}
          >
            Tümü
          </button>
          {mealCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                filter === cat.id
                  ? "bg-sage text-white shadow-lg shadow-sage/30"
                  : "bg-white text-forest/70 hover:bg-sage/10 dark:bg-dark-card dark:text-cream/70"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </AnimatedSection>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((meal) => (
              <motion.div
                key={meal.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 dark:bg-dark-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={meal.image}
                    alt={meal.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sage backdrop-blur-sm">
                    <Flame className="h-3 w-3" />
                    {meal.calories} kcal
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-forest dark:text-cream">
                    {meal.name}
                  </h3>
                  <p className="mt-1 text-xs text-forest/60 dark:text-cream/50">
                    {meal.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
