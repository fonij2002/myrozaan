"use client";

import { motion } from "framer-motion";
import { getScentProfiles } from "@/data/scentProfiles";

export function ScentPersonalities() {
  const profiles = getScentProfiles();

  return (
    <section
      id="scents"
      className="relative bg-(--rozaan-primary) py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 text-[10px] tracking-[0.5em] text-foreground/50">
            شخصیت رایحه‌ها
          </div>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            هر رایحه، یک حال
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {profiles.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group flex flex-col items-center text-center"
            >
              <div
                className="mb-5 h-32 w-32 rounded-full transition-transform duration-700 group-hover:scale-110 md:h-40 md:w-40"
                style={{
                  backgroundColor: p.color,
                  boxShadow: `0 20px 60px -20px ${p.color}`,
                }}
              />
              <h3 className="font-display text-xl text-foreground md:text-2xl">
                {p.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground/60 md:text-sm">
                {p.mood}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
