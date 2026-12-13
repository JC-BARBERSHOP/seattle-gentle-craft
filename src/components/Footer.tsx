import { Link } from "react-router-dom";
import officialLogo from "@/assets/joan-cruz-official-logo.webp";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/i18n/language";

const Footer = () => {
  const { copy } = useLanguage();

  return (
    <footer className="bg-charcoal-dark border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img
              src={officialLogo}
              alt="JC Barbershop Seattle"
              className="h-12 w-auto mb-4" />
            
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              {copy.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-foreground mb-6">
              {copy.footer.servicesHeading}
            </h4>
            <nav className="space-y-3">
              {copy.footer.serviceLinks.map((link) =>
              <Link
                key={link.to}
                to={link.to}
                className="block font-sans text-sm text-muted-foreground hover:text-primary transition-colors">
                
                  {link.label}
                </Link>
              )}
              <a
                href="https://app.squareup.com/gift/ML28S32KYFAJC/order"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-sans text-sm text-muted-foreground hover:text-primary transition-colors">
                
                {copy.footer.giftCards}
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-foreground mb-6">
              {copy.footer.contact}
            </h4>
            <div className="space-y-3 font-sans text-sm text-muted-foreground">
              <p>Joan Cruz Barbershop</p>
              <p>Seattle, WA</p>
              <a className="block hover:text-primary transition-colors" href="tel:+12063878049">
                (206) 387-8049
              </a>
            </div>

            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-foreground mt-6 mb-3">
              {copy.footer.hours}
            </h4>
            <div className="space-y-1 font-sans text-sm text-muted-foreground">
              <p>{copy.footer.weekdays}</p>
              <p>{copy.footer.weekend}</p>
            </div>
          </div>
        </div>

        <div className="divider-subtle mt-12 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} Joan Cruz Barbershop. {copy.footer.rights}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p className="font-sans text-xs text-muted-foreground">
              {copy.footer.tagline}
            </p>
            <LanguageToggle variant="footer" />
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;
