import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.home, href: "#home" },
    { label: t.services, href: "#layanan" },
    { label: t.about, href: "#tentang" },
    { label: t.why, href: "#produk" },
    { label: t.testimonials, href: "#insights" },
    { label: t.contact, href: "#kontak" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const langOptions = [
    { code: "en" as const, flag: "🇬🇧", label: "EN" },
    { code: "id" as const, flag: "🇮🇩", label: "ID" },
  ];

  const currentLang = langOptions.find((o) => o.code === lang)!;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-card" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-18 py-3">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-3 group"
          onClick={() => handleNavClick("#home")}
          data-ocid="nav.link"
        >
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center shadow-md group-hover:bg-navy-dark transition-colors">
            <span className="font-display font-bold text-white text-sm tracking-tight">
              DC
            </span>
          </div>
          <div className="hidden sm:block text-left">
            <span className="font-display font-bold text-navy text-lg leading-tight block">
              DAC Corporation
            </span>
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase leading-none">
              www.daccorp.co.id
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-gold transition-colors rounded-md"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side: Language Switcher + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Dropdown */}
          <div ref={langRef} className="relative" data-ocid="nav.dropdown_menu">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-border hover:border-gold hover:text-gold text-sm font-medium text-foreground transition-all"
              data-ocid="nav.toggle"
            >
              <span className="text-base leading-none">{currentLang.flag}</span>
              <span>{currentLang.label}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 bg-white border border-border rounded-xl shadow-card overflow-hidden min-w-[110px] z-50"
                >
                  {langOptions.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary ${
                        lang === opt.code
                          ? "text-gold bg-gold/5 font-semibold"
                          : "text-foreground"
                      }`}
                      data-ocid="nav.link"
                    >
                      <span className="text-base">{opt.flag}</span>
                      <span>{opt.label}</span>
                      {lang === opt.code && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <Button
            className="bg-gold hover:bg-gold-dark text-white font-semibold px-5 py-2 rounded-full shadow-gold transition-all hover:shadow-lg"
            onClick={() => handleNavClick("#kontak")}
            data-ocid="nav.primary_button"
          >
            {t.cta}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden p-2 text-navy"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:text-gold hover:bg-secondary rounded-lg transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}

              {/* Mobile Language Switcher */}
              <div className="flex gap-2 px-4 py-2">
                {langOptions.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium transition-all ${
                      lang === opt.code
                        ? "border-gold bg-gold/10 text-gold font-semibold"
                        : "border-border text-foreground hover:border-gold hover:text-gold"
                    }`}
                    data-ocid="nav.toggle"
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              <Button
                className="mt-2 bg-gold hover:bg-gold-dark text-white font-semibold rounded-full"
                onClick={() => handleNavClick("#kontak")}
                data-ocid="nav.primary_button"
              >
                {t.cta}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
