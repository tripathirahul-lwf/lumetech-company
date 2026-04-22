import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917317511831";
  const text = encodeURIComponent("Hi Lumetech, I would like to discuss a software project.");

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Lumetech on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange-gradient text-white shadow-glow transition-transform hover:-translate-y-1"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
