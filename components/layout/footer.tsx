import { Clock3, Mail, MapPin, MessageCircleMore, PhoneCall } from "lucide-react";

import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { companyInfo, footerLinks, footerQuickLinks, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer id="kontak" className="border-t bg-[var(--primary)] text-white">
      <div className="container-shell grid gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.8fr_0.8fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
            {companyInfo.name}
          </p>
          <h3 className="mt-4 text-2xl font-semibold">
            Bisnis Supply membantu kebutuhan usaha berjalan lebih cepat, rapi, dan nyaman untuk dikelola.
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/70">
            Fokus kami adalah mempermudah pelanggan untuk bertanya, cek kebutuhan, lalu lanjut order tanpa proses yang membingungkan.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {footerLinks.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs text-white/70">
                {item}
              </span>
            ))}
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" className="mt-8 bg-white text-[var(--primary)] hover:bg-white/90" />
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Kontak</h4>
          <div className="mt-4 grid gap-4 text-sm text-white/80">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
              <MessageCircleMore className="size-4" />
              WhatsApp: {companyInfo.whatsappDisplay}
            </a>
            <div className="flex items-center gap-3">
              <PhoneCall className="size-4" />
              Kontak cepat untuk konsultasi dan pemesanan
            </div>
            <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 transition hover:text-white">
              <Mail className="size-4" />
              Email: {companyInfo.email}
            </a>
            <div className="flex items-center gap-3">
              <MapPin className="size-4" />
              {companyInfo.address}
            </div>
            <div className="flex items-center gap-3">
              <Clock3 className="size-4" />
              Jam operasional: {companyInfo.hours}
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-4" />
              Area layanan: {companyInfo.area}
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Quick Links</h4>
          <div className="mt-4 grid gap-3 text-sm text-white/80">
            {footerQuickLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
