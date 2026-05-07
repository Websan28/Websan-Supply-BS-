import { MessageCircle } from "lucide-react";

import { whatsappLink } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami via WhatsApp"
        className="fixed bottom-5 right-5 z-50 hidden items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(31,111,95,0.28)] transition hover:-translate-y-1 hover:bg-[#17594d] md:inline-flex"
      >
        <MessageCircle className="size-5" />
        WhatsApp
      </a>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/70 bg-white/92 p-3 shadow-[0_-10px_25px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Sekarang"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(31,111,95,0.24)] transition hover:bg-[#17594d]"
        >
          <MessageCircle className="size-5" />
          Chat WhatsApp Sekarang
        </a>
      </div>
    </>
  );
}
