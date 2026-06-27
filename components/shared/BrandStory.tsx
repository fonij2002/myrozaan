"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { getBrand } from "@/data/brand";

export function BrandStory() {
  const { story } = getBrand();
  return (
    <section id="story" className="relative bg-background py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:gap-24">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <div className="overflow-hidden rounded-[2.5rem]">
            <Image
              src="/images/story.jpg"
              alt="گل‌های خشک"
              width={1280}
              height={1280}
              loading="lazy"
              className="h-[28rem] w-full object-cover md:h-[34rem]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="order-1 md:order-2"
        >
          <h2 className="font-display text-4xl leading-snug text-foreground md:text-5xl">
            رایحه‌ای از جنس خاطره
          </h2>
          <div className="mt-8 space-y-5 text-base leading-loose text-foreground/70 md:text-lg">
            {story.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
