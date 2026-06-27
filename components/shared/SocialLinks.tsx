"use client";

import { motion } from "framer-motion";
import { getSocialLinks } from "@/data/socials";

export function SocialLinks() {
  const socials = getSocialLinks();
  return (
    <section id="social" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="mb-3 text-[10px] tracking-[0.5em] text-foreground/50">
          همراه ما باشید
        </div>
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          رزان در شبکه‌های اجتماعی
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {socials.map((s, i) => (
            <motion.a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group rounded-2xl border border-foreground/10 bg-(--rozaan-primary) px-5 py-6 transition-all hover:border-foreground/25 hover:-translate-y-1"
            >
              <div className="text-sm text-foreground/60">{s.label}</div>
              <div
                dir="ltr"
                className="mt-2 font-display text-base text-foreground"
              >
                {s.handle}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
