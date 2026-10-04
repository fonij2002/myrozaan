"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { cn } from "@/lib/utils";

type NavLink = {
  href: string;
  label: string;
};

type NavBarProps = {
  links?: NavLink[];
  className?: string;
};

const defaultLinks: NavLink[] = [
  { href: "#scents", label: "رایحه‌ها" },
  { href: "#story", label: "داستان ما" },
];

const LOGO_SRC = "/images/logo/logo-pink.png";

export function NavBar({ links, className }: NavBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = links ?? defaultLinks;

  const orderedLinks = useMemo(() => navLinks, [navLinks]);

  const scrollToSection = (href: string) => {
    setIsMenuOpen(false);

    if (href === "#top") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    const section = document.querySelector(href);
    if (!section) return;

    const navbarOffset = 88;
    const top =
      section.getBoundingClientRect().top + window.scrollY - navbarOffset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  const LogoLink = ({ className }: { className?: string }) => (
    <Link
      href="#top"
      onClick={(event) => {
        event.preventDefault();
        scrollToSection("#top");
      }}
      aria-label="رفتن به ابتدای صفحه"
      className={cn(
        "relative flex h-11 w-28 shrink-0 items-center justify-center overflow-hidden",
        className,
      )}
    >
      <Image
        src={LOGO_SRC}
        alt="لوگوی رُزان"
        fill
        priority
        sizes="112px"
        className="scale-110 object-contain"
      />
    </Link>
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full bg-transparent",
        className,
      )}
      dir="rtl"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-4">
        <nav
          className={cn(
            "flex h-16 items-center justify-between gap-4 rounded-2xl border border-border/80 bg-background/70 px-4 shadow-sm backdrop-blur-xl",
            "supports-[backdrop-filter]:bg-background/55",
            "md:h-18 md:px-6",
          )}
        >
          <div className="flex items-center gap-6">
            <LogoLink />

            {orderedLinks.length > 0 && (
              <NavigationMenu className="hidden md:flex">
                <NavigationMenuList className="gap-1">
                  {orderedLinks.map((link) => (
                    <NavigationMenuItem key={link.href}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={link.href}
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToSection(link.href);
                          }}
                          className={cn(
                            "rounded-xl px-4 py-2 text-sm font-bold transition-colors",
                            "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          {link.label}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            )}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Button
              size="lg"
              onClick={() => scrollToSection("#order")}
              className="rounded-xl font-black shadow-sm transition-all hover:shadow-md"
            >
              ثبت سفارش
            </Button>
          </div>

          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl md:hidden"
                aria-label="باز کردن منو"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="top"
              dir="rtl"
              className="border-b border-border/80 bg-background/95 px-4 pb-6 pt-4 backdrop-blur-xl [&>button]:hidden"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>منوی اصلی</SheetTitle>
              </SheetHeader>

              <div className="mx-auto w-full max-w-6xl">
                <div className="mb-6 flex h-12 items-center justify-between">
                  <LogoLink className="h-11 w-28" />

                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-xl"
                    aria-label="بستن منو"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>

                <div className="flex flex-col gap-2">
                  {orderedLinks.map((link) => (
                    <Button
                      key={link.href}
                      asChild
                      variant="ghost"
                      className={cn(
                        "h-12 justify-end rounded-xl px-4 text-right text-base font-bold",
                        "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                      onClick={() => scrollToSection(link.href)}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  ))}
                </div>

                <Button
                  size="lg"
                  onClick={() => scrollToSection("#order")}
                  className="mt-5 h-12 w-full rounded-xl font-black shadow-sm transition-all hover:shadow-md"
                >
                  ثبت سفارش
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  );
}
