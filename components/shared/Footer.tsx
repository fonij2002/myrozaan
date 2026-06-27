"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { FaInstagram, FaTelegram } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import {
  socialLinksConfig,
  type SocialLinkConfig,
} from "@/configs/social-links.config";
import { cn } from "@/lib/utils";

const BaleIcon = ({ className }: { className?: string }) => (
  <span className={cn("text-sm font-black leading-none", className)}>بله</span>
);

const socialIcons: Record<SocialLinkConfig["icon"], React.ReactNode> = {
  instagram: <FaInstagram className="h-5 w-5" />,
  telegram: <FaTelegram className="h-5 w-5" />,
  bale: <BaleIcon />,
};

type FooterProps = {
  socialLinks?: SocialLinkConfig[];
  className?: string;
};

export function Footer({
  socialLinks = socialLinksConfig,
  className,
}: FooterProps) {
  const t = useTranslations("Footer");

  return (
    <footer className={cn("w-full bg-transparent px-4 pb-4 pt-10", className)}>
      <div className="mx-auto w-full max-w-6xl">
        <div
          className={cn(
            "flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/80 bg-background/70 px-4 py-4 shadow-sm backdrop-blur-xl",
            "supports-[backdrop-filter]:bg-background/55",
            "md:flex-row md:px-6",
          )}
        >
          <p className="text-center text-xs font-medium text-muted-foreground md:text-sm">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>

          {socialLinks.length > 0 && (
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={`${social.label}-${social.href}`}
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label={social.label}
                  className={cn(
                    "h-10 w-10 rounded-xl border border-transparent",
                    "text-primary transition-colors",
                    "hover:border-border hover:bg-background/50 hover:text-primary",
                  )}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                  >
                    {socialIcons[social.icon]}
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
