import { MessageCircle } from "lucide-react";
import { clinic } from "@/config/clinic";

export function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={`https://wa.me/${clinic.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
      aria-label={label}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
