const messages = [
  "Free delivery on orders over KSh 5,000",
  "New in: Noir Rose Eau de Parfum",
  "Pay easily via M-Pesa on checkout",
];

export default function TopBar() {
  return (
    <div className="bg-ink text-paper text-xs">
      <div className="container-glamify flex h-9 items-center justify-between gap-4 overflow-hidden">
        <p className="truncate tracking-wide">{messages[0]}</p>
        <a
          href="https://wa.me/254114481515"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-1.5 tracking-wide text-stone-200 hover:text-glam-400 sm:flex"
        >
          <span aria-hidden>💬</span> WhatsApp: +254 114 481515
        </a>
      </div>
    </div>
  );
}
