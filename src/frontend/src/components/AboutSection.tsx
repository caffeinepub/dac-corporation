import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { Award, BookOpen, Globe, Lightbulb, Target, Users } from "lucide-react";
import { motion } from "motion/react";

const credentialIcons = [BookOpen, Users, Lightbulb, Globe, Award, Target];

export function AboutSection() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="tentang" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            {t.label}
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl lg:text-5xl mt-3">
            {t.heading}
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/uploads/20240713_094342_0000-1.png"
                alt="Dr. Andi Chaidir - Coach DAC"
                className="w-full object-cover aspect-[4/5]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-6">
                <div className="text-white font-display font-bold text-xl">
                  Dr. Andi Chaidir
                </div>
                <div className="text-gold text-sm">Coach DAC</div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold text-white rounded-2xl p-5 shadow-gold">
              <div className="font-display font-bold text-3xl">2021</div>
              <div className="text-xs font-medium">{t.founded}</div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-navy text-3xl md:text-4xl">
                Dr. Andi Chaidir
              </h3>
              <div className="text-gold font-semibold text-lg mt-1">
                Founder & CEO DAC Corporation
              </div>
              <div className="text-muted-foreground font-medium mt-1">
                Management Consultant & Business Coach
              </div>
            </div>

            <blockquote className="border-l-4 border-gold pl-4 italic text-navy/80 font-medium">
              "{t.motto}"
            </blockquote>

            <p className="text-foreground leading-relaxed text-base">
              {t.bio1}
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              {t.bio2}
            </p>

            {/* Credential badges */}
            <div className="grid grid-cols-2 gap-3">
              {t.credentials.map((label, i) => {
                const Icon = credentialIcons[i] ?? BookOpen;
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 bg-secondary rounded-xl p-3"
                  >
                    <Icon size={18} className="text-gold flex-shrink-0" />
                    <span className="text-sm font-medium text-navy">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            <Button
              className="bg-navy hover:bg-navy-dark text-white rounded-full px-8 font-semibold transition-all hover:shadow-lg"
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/company/daccorp/",
                  "_blank",
                )
              }
              data-ocid="about.primary_button"
            >
              {t.linkedinBtn}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
