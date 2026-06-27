"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { faqItemsConfig, type FAQItemConfig } from "@/configs/faq.config";
import { cn } from "@/lib/utils";

type FAQSectionProps = {
  items?: FAQItemConfig[];
  className?: string;
};

export function FAQSection({
  items = faqItemsConfig,
  className,
}: FAQSectionProps) {
  const t = useTranslations("FAQ");

  const [openItemId, setOpenItemId] = useState<string | null>(
    items[0]?.id ?? null,
  );

  const toggleItem = (id: string) => {
    setOpenItemId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section
      id="faq"
      className={cn(
        "w-full bg-background px-4 py-20 text-foreground md:py-24",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          {/* <span className="mb-3 inline-flex rounded-full border border-border/80 bg-background/70 px-4 py-1.5 text-xs font-bold text-primary shadow-sm backdrop-blur-xl">
            {t("eyebrow")}
          </span> */}

          <h2 className="font-display text-3xl font-black tracking-tight md:text-5xl">
            {t("title")}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
            {t("description")}
          </p>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {items.map((item) => {
            const isOpen = openItemId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-2xl border border-border/80 bg-background/70 shadow-sm backdrop-blur-xl transition-colors duration-300",
                  "supports-[backdrop-filter]:bg-background/55",
                  isOpen && "bg-background/80",
                )}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-5 py-4 text-start",
                    "transition-colors duration-300 hover:bg-muted/40",
                    "md:px-6 md:py-5",
                  )}
                >
                  <span className="text-sm font-black leading-7 text-foreground md:text-base">
                    {t(`items.${item.id}.question`)}
                  </span>

                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/60 text-primary transition-all duration-300",
                      isOpen && "bg-primary text-primary-foreground",
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-0 md:px-6 md:pb-6">
                      <p className="text-sm leading-7 text-muted-foreground md:text-base">
                        {t(`items.${item.id}.answer`)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
