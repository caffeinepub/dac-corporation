import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { Lightbulb, Shield, TrendingUp, Trophy } from "lucide-react";
import { motion } from "motion/react";

const featureIcons = [Trophy, Shield, Lightbulb, TrendingUp];

export function WhyChooseSection() {
  const { lang } = useLanguage();
  const t = translations[lang].why;

  return (
    <section id="produk" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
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
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.features.map((feature, index) => {
            const Icon = featureIcons[index] ?? Trophy;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="text-center group"
                data-ocid={`features.item.${index + 1}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
                  <Icon size={28} className="text-gold" />
                </div>
                <h3 className="font-display font-bold text-navy text-xl mb-1">
                  {feature.title}
                </h3>
                <div className="text-gold font-semibold text-sm mb-3">
                  {feature.subtitle}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
