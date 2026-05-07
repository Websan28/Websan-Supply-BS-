"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";
import { companyInfo, navItems } from "@/lib/site";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="container-shell px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          <a href="#hero" className="text-lg font-semibold tracking-[0.2em] text-[var(--primary)]">
            {companyInfo.shortName}
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border bg-white px-3 py-1 text-xs font-semibold text-[var(--accent)] shadow-sm">
              Fast response
            </span>
            <WhatsAppButton label="Chat WhatsApp" size="sm" />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            type="button"
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
        {isOpen ? (
          <div id="mobile-navigation" className="border-t py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
                >
                  {item.label}
                </a>
              ))}
              <WhatsAppButton label="Konsultasi via WhatsApp" className="mt-2 w-full" />
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
