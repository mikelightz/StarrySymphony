import { Instagram, Facebook, Mail } from "lucide-react";
import MoonPhases from "@/components/MoonPhases";
import NewsletterForm from "@/components/NewsletterForm";
import { useLocation } from "wouter";
import { useSanityQuery } from "@/hooks/useSanity";

export default function Footer() {
  const [, setLocation] = useLocation();
  const { data: settings } = useSanityQuery<any>(
    `*[_id == "siteSettings"][0]{brandName, footerTagline, copyrightName, contactEmail, instagramUrl, facebookUrl}`
  );

  const brandName = settings?.brandName || "OmFlor Wellness";
  const footerTagline = settings?.footerTagline || "Your sacred space for astrological wisdom and embodied living.";
  const copyrightName = settings?.copyrightName || "OmFlor Wellness";
  const instagramUrl = settings?.instagramUrl || "https://www.instagram.com/omflorwellness/";
  const facebookUrl = settings?.facebookUrl || "https://facebook.com";
  const contactEmail = settings?.contactEmail || "omflorwellness@gmail.com";

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setLocation(href);
  };

  return (
    <footer className="bg-background text-foreground py-16 relative z-10 mt-safe border-t border-border/40">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          <div className="text-center md:text-left max-w-sm">
            <h2 className="font-playfair tracking-widest uppercase font-light text-2xl mb-4 text-foreground">
              {brandName}
            </h2>
            <p className="text-muted-foreground mb-6 font-lato font-light leading-relaxed">
              {footerTagline}
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <SocialLink href={instagramUrl} icon={<Instagram size={18} />} />
              <SocialLink href={facebookUrl} icon={<Facebook size={18} />} />
              <SocialLink href={`mailto:${contactEmail}`} icon={<Mail size={18} />} />
            </div>
          </div>

          <div className="w-full md:w-auto">
            <NewsletterForm />
          </div>
        </div>

        {/* Moon phase divider */}
        <div className="my-12 opacity-80">
          <MoonPhases color="gold" />
        </div>

        <div className="text-center text-muted-foreground/80 text-sm font-lato font-light tracking-wide">
          <p>
            &copy; {new Date().getFullYear()} {copyrightName}. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <a
              href="/privacy"
              className="group inline-block hover:text-gold transition duration-500 ease-out"
              onClick={(e) => handleNav(e, "/privacy")}
            >
              <span>Privacy Policy</span>
              <span
                aria-hidden="true"
                className="block h-[1px] w-full bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
              />
            </a>
            <a
              href="/terms"
              className="group inline-block hover:text-gold transition duration-500 ease-out"
              onClick={(e) => handleNav(e, "/terms")}
            >
              <span>Terms of Service</span>
              <span
                aria-hidden="true"
                className="block h-[1px] w-full bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
}

function SocialLink({ href, icon }: SocialLinkProps) {
  return (
    <a
      href={href}
      className="text-muted-foreground hover:text-gold transition duration-300 transform hover:scale-110"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}
