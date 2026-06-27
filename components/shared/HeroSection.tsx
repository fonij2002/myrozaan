"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowDown, Gift, Leaf, Sparkles, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBrand } from "@/data/brand";
import { getOrderContact } from "@/data/socials";
import { cn } from "@/lib/utils";

const heroFeatures = [
  {
    key: "soft",
    icon: Leaf,
  },
  {
    key: "minimal",
    icon: WandSparkles,
  },
  {
    key: "gift",
    icon: Gift,
  },
] as const;

export function HeroSection() {
  const t = useTranslations("Hero");
  const brand = getBrand();
  const order = getOrderContact();

  return (
    <section className="relative min-h-svh w-full overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-rozaan.png"
          alt={t("imageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] opacity-50 md:object-[62%_center] lg:object-center"
        />

        <div className="absolute inset-0 bg-linear-to-b from-background/55 via-background/70 to-background" />
        <div className="absolute inset-0 bg-radial-[circle_at_50%_0%] from-primary/15 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-6xl items-center px-4 pb-20 pt-28 md:pt-32">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={cn(
                "mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border/80",
                "bg-background/70 px-4 py-2 text-xs font-bold text-primary shadow-sm backdrop-blur-xl",
                "supports-[backdrop-filter]:bg-background/55",
                "lg:mx-0",
              )}
            >
              <Sparkles className="h-4 w-4" />
              <span>{t("eyebrow")}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
              className="font-display text-5xl font-black leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl"
            >
              {brand.namePersian}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="mx-auto mt-6 max-w-xl lg:mx-0"
            >
              <p className="text-base font-black leading-8 text-foreground md:text-lg">
                {brand.tagline}
              </p>

              <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:mx-0" />

              <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
                {t("cardDescription")}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl px-8 font-black shadow-sm transition-all hover:shadow-md"
              >
                <a href="#collections">{t("primaryCta")}</a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-border/80 bg-background/60 px-8 font-black backdrop-blur-xl transition-all hover:bg-background/80"
              >
                <a href="#order">{t("secondaryCta")}</a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
              className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3 lg:mx-0"
            >
              {heroFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.key}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border border-border/80",
                      "bg-background/55 p-4 text-start shadow-sm backdrop-blur-xl",
                      "supports-[backdrop-filter]:bg-background/40",
                      "transition-all duration-300 hover:-translate-y-1 hover:bg-background/70 hover:shadow-md",
                    )}
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </div>

                    <p className="text-sm font-black leading-6 text-foreground">
                      {t(`features.${feature.key}`)}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-background/60 p-3 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/45">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted">
                <Image
                  src="/images/hero-product.png"
                  alt={t("productImageAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-background/65 via-transparent to-transparent" />
              </div>
            </div>

            <div className="absolute -end-4 -top-4 hidden rounded-2xl border border-border/80 bg-background/70 px-4 py-3 text-xs font-black text-primary shadow-sm backdrop-blur-xl md:block">
              {t("floatingBadge")}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background/60 backdrop-blur-xl"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
