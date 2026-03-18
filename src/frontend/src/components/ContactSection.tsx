import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSubmitContact } from "@/hooks/useQueries";
import { translations } from "@/translations";
import { CheckCircle, Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitContact = useSubmitContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error(t.errorFill);
      return;
    }
    try {
      await submitContact.mutateAsync(form);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success(t.successToast);
    } catch {
      toast.error(t.errorSend);
    }
  };

  const contactInfo = [
    { icon: MapPin, label: t.infoAddress, value: "Sidoarjo, Jawa Timur" },
    { icon: Mail, label: t.infoEmail, value: "info@daccorp.co.id" },
    { icon: Globe, label: t.infoWebsite, value: "www.daccorp.co.id" },
    { icon: Phone, label: t.infoPhone, value: "+62 889-9090-9888" },
  ];

  return (
    <section id="kontak" className="relative py-24">
      <div className="contact-gradient absolute inset-0" />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-light text-sm font-semibold tracking-widest uppercase">
            {t.label}
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl lg:text-5xl mt-3">
            {t.heading}
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl p-8 shadow-card-hover"
          >
            {submitted ? (
              <div
                className="text-center py-12"
                data-ocid="contact.success_state"
              >
                <CheckCircle size={56} className="text-gold mx-auto mb-4" />
                <h3 className="font-display font-bold text-navy text-2xl mb-2">
                  {t.successTitle}
                </h3>
                <p className="text-muted-foreground">{t.successMsg}</p>
                <Button
                  className="mt-6 bg-gold hover:bg-gold-dark text-white rounded-full"
                  onClick={() => setSubmitted(false)}
                  data-ocid="contact.secondary_button"
                >
                  {t.sendAgain}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-bold text-navy text-xl mb-6">
                  {t.formTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="contact-name"
                      className="text-navy font-medium text-sm"
                    >
                      {t.nameLabel}
                    </Label>
                    <Input
                      id="contact-name"
                      placeholder={t.namePlaceholder}
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="border-border focus-visible:ring-gold"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="contact-email"
                      className="text-navy font-medium text-sm"
                    >
                      {t.emailLabel}
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder={t.emailPlaceholder}
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="border-border focus-visible:ring-gold"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="contact-subject"
                    className="text-navy font-medium text-sm"
                  >
                    {t.subjectLabel}
                  </Label>
                  <Input
                    id="contact-subject"
                    placeholder={t.subjectPlaceholder}
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                    className="border-border focus-visible:ring-gold"
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="contact-message"
                    className="text-navy font-medium text-sm"
                  >
                    {t.messageLabel}
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder={t.messagePlaceholder}
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="border-border focus-visible:ring-gold resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitContact.isPending}
                  className="w-full bg-gold hover:bg-gold-dark text-white font-semibold rounded-full py-3 transition-all hover:shadow-gold"
                  data-ocid="contact.submit_button"
                >
                  {submitContact.isPending ? (
                    t.sendingBtn
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      {t.sendBtn}
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display font-bold text-white text-2xl md:text-3xl mb-2">
                {t.readyTitle}
              </h3>
              <p className="text-white/80 leading-relaxed">{t.readyText}</p>
            </div>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs font-medium uppercase tracking-wider">
                      {label}
                    </div>
                    <div className="text-white font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="font-semibold text-white mb-2">
                {t.hoursTitle}
              </div>
              <div className="space-y-1 text-white/70 text-sm">
                <div className="flex justify-between">
                  <span>{t.monday}</span>
                  <span>08:00 – 17:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.saturday}</span>
                  <span>09:00 – 13:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.sunday}</span>
                  <span className="text-white/40">{t.closed}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
