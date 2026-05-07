import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { companyInfo, whatsappLink } from "@/lib/site";

type WhatsAppButtonProps = {
  className?: string;
  label?: string;
  variant?: "default" | "secondary" | "outline" | "accent";
  size?: "default" | "sm" | "lg" | "icon";
  message?: string;
};

export function WhatsAppButton({
  className,
  label = "Chat WhatsApp",
  variant = "accent",
  size = "default",
  message,
}: WhatsAppButtonProps) {
  const href = message
    ? `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(message)}`
    : whatsappLink;

  return (
    <Button asChild className={cn(className)} size={size} variant={variant}>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
        <MessageCircle className="size-4" />
        {label}
      </a>
    </Button>
  );
}
