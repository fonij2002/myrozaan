"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  MessageCircle,
  PackageCheck,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getOrderContact } from "@/data/socials";
import { cn } from "@/lib/utils";

const orderSteps = [
  {
    key: "message",
    icon: MessageCircle,
  },
  {
    key: "confirm",
    icon: ShieldCheck,
  },
  {
    key: "delivery",
    icon: PackageCheck,
  },
] as const;

export function OrderSection() {
  const t = useTranslations("Order");
  const order = getOrderContact();

  return (
    <section
      id="order"
      className="relative overflow-hidden bg-background px-4 py-20 text-foreground md:py-28"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute start-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -end-24 bottom-10 h-80 w-80 rounded-full bg-foreground/5 blur-3xl" />
        <div className="absolute -start-24 top-24 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className={cn(
            "relative overflow-hidden rounded-[2rem] border border-border/80",
            "bg-background/70 p-4 shadow-sm backdrop-blur-xl",
            "supports-[backdrop-filter]:bg-background/55",
            "md:p-6",
          )}
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div
            className={cn(
              "relative grid gap-6 rounded-[1.5rem] border border-border/60",
              "bg-linear-to-br from-(--rozaan-rose)/20 via-background/70 to-(--rozaan-caramel)/20",
              "p-6 md:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10",
            )}
          >
            <div className="flex flex-col justify-center text-center lg:text-start">
              <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-foreground md:text-5xl">
                {t("title")}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8 lg:mx-0">
                {t("description")}
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-xl px-8 font-black shadow-sm transition-all hover:shadow-md"
                >
                  <a href={order.primaryUrl} target="_blank" rel="noreferrer">
                    <Send className="h-4 w-4" />
                    {t("primaryCta")}
                  </a>
                </Button>

                <div
                  className={cn(
                    "inline-flex h-12 items-center rounded-xl border border-border/80",
                    "bg-background/60 px-5 text-sm font-bold text-muted-foreground backdrop-blur-xl",
                  )}
                >
                  <span dir="ltr">{order.primaryHandle}</span>
                </div>
              </div>
            </div>

            <div
              className={cn(
                "rounded-[1.5rem] border border-border/80 bg-background/65",
                "p-4 shadow-sm backdrop-blur-xl",
                "supports-[backdrop-filter]:bg-background/45",
              )}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="text-start">
                  <p className="text-sm font-black text-foreground">
                    {t("cardTitle")}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">
                    {t("cardDescription")}
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-primary/10 text-primary">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {orderSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <motion.div
                      key={step.key}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.6,
                        delay: 0.1 + index * 0.08,
                        ease: "easeOut",
                      }}
                      className={cn(
                        "group flex items-center gap-3 rounded-2xl border border-border/70",
                        "bg-background/60 p-3 transition-all duration-300",
                        "hover:-translate-y-0.5 hover:bg-background/80 hover:shadow-sm",
                      )}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="text-start">
                        <p className="text-sm font-black text-foreground">
                          {t(`steps.${step.key}.title`)}
                        </p>
                        <p className="mt-1 text-xs leading-6 text-muted-foreground">
                          {t(`steps.${step.key}.description`)}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
