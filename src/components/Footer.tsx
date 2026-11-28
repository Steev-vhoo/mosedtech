import Image from "next/image";

export function Footer() {
  return (
    <footer className="no-print hidden md:block bg-ink text-neutral-300 text-sm">
      <div className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Image src="/mos-logo.png" alt="" width={36} height={36} className="bg-white rounded-full" />
            <span className="font-bold text-white">MOS EDTECH</span>
          </div>
          <span className="italic">Your unfair advantage to ignite the world</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-white">Talk to us</span>
          <span>
            <a href="tel:+233559196426" className="hover:text-white">0559196426</a> / <a href="tel:+233509509221" className="hover:text-white">0509509221</a>
          </span>
          <span>29 Plumbago St, Dansoman Exhibition, near the Amazing Grace SDA church</span>
          <span>GPS: GA-567-4268</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-white">Follow us</span>
          <span>LinkedIn · MOS Edtech</span>
          <span>Facebook · MOS Edtech</span>
        </div>
      </div>
    </footer>
  );
}
