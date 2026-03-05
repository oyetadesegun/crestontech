"use client";

import Image from "next/image";
import logo from "@/src/assets/logo.png";
import { ArrowUp } from "lucide-react";

export default function FooterV2() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#06080A] pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Huge subtle text in background */}
      <h1 className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[15vw] font-display font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        CRESTONTECH
      </h1>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Image src={logo} alt="CEL" className="h-12 w-auto mb-6 brightness-[1.2]" />
            <p className="text-white/40 max-w-sm font-light leading-relaxed">
              We lay the groundwork for tomorrow. Premier piling and geotechnical engineering solutions for the most demanding structures in West Africa.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest text-sm mb-6">Navigation</h4>
            <div className="flex flex-col gap-4">
              {["Home", "Expertise", "Work", "Legacy"].map((item) => (
                <a key={item} href={`#v2-${item.toLowerCase()}`} className="text-white/40 hover:text-primary transition-colors w-fit">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest text-sm mb-6">Socials</h4>
            <div className="flex flex-col gap-4">
              {["LinkedIn", "Instagram", "Facebook"].map((item) => (
                <a key={item} href="#" className="text-white/40 hover:text-white transition-colors w-fit flex items-center gap-2 group">
                  <span className="w-0 h-px bg-white group-hover:w-4 transition-all duration-300" />
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4 md:mb-0">
            <p className="text-white/30 text-sm font-light text-center md:text-left">
              © {new Date().getFullYear()} Crestontech Engineering Limited. All rights reserved. RC: 1796046.
            </p>
            <a href="/login" className="text-white/30 hover:text-primary text-sm transition-colors">
              Admin Login
            </a>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
