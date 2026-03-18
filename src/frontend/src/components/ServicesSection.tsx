import { useLanguage } from "@/contexts/LanguageContext";
import { useGetServices } from "@/hooks/useQueries";
import { translations } from "@/translations";
import { BarChart3, Code2, Users } from "lucide-react";
import { motion } from "motion/react";

const icons = [BarChart3, Users, Code2];

const iconMap: Record<string, React.ElementType> = {
  consulting: BarChart3,
  hr: Users,
  it: Code2,
  default: BarChart3,
};

export function ServicesSection() {
  const { lang } = useLanguage();
  const t = translations[lang].services;
  const { data: services } = useGetServices();

  const displayServices =
    services && services.length > 0
      ? services.map((s, i) => ({
          icon: iconMap[s.iconName] ?? icons[i % 3] ?? BarChart3,
          title: s.title,
          description: s.description,
        }))
      : t.items.map((item, i) => ({
          icon: icons[i % 3] ?? BarChart3,
          title: item.title,
          description: item.description,
        }));

  return (
    <section id="layanan" className="relative py-24">
      {/* Navy gradient band */}
      <div className="navy-gradient absolute inset-0" />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        {/* Section Header */}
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
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl lg:text-5xl mt-3">
            {t.heading}
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 group"
                data-ocid={`services.item.${index + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon size={26} className="text-gold" />
                </div>
                <h3 className="font-display font-bold text-navy text-xl mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-gold font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t.learnMore}</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
