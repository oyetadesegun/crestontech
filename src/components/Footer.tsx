import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/src/assets/logo.png";
import Image from "next/image";

const Footer = () => {
  let year = new Date().getFullYear();
  // const EMAI
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Image src={logo} alt="Crestontech Engineering" className="h-16 w-auto mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Specialists in piling, building construction, and geotechnical engineering. 
              Building Nigeria's future, one foundation at a time.
            </p>
            <p className="text-xs text-muted-foreground mt-3">RC: 1796046</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
            <div className="space-y-3">
              {["Home", "Services", "Projects", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                2nd Gate, Mopol Zone, Oke-Ira, Sangotedo, Lagos.
              </div>
              <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL_ADDRESS || 'projects@crestontechengineering.com'}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                {process.env.NEXT_PUBLIC_EMAIL_ADDRESS || 'projects@crestontechengineering.com'}
              </a>
              <a href="tel:08031186324" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                08031186324 / 09066965057
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-border mt-12 pt-8 text-sm text-muted-foreground">
          <p className="mb-4 md:mb-0">
            © {new Date().getFullYear()} Crestontech Engineering Limited. All rights reserved.
          </p>
          <a href="/login" className="hover:text-primary transition-colors">
            Admin Login
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
