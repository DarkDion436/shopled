export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/254114481515"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 bg-glam-500 px-4 py-3 text-xs font-semibold uppercase tracking-widest2 text-paper shadow-panel transition-colors hover:bg-ink"
    >
      <span aria-hidden>💬</span> Chat to Order
    </a>
  );
}
