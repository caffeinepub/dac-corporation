import { useLanguage } from "@/contexts/LanguageContext";
import { useGetTestimonials } from "@/hooks/useQueries";
import { translations } from "@/translations";
import { Quote } from "lucide-react";
import { motion } from "motion/react";

const fallbackTestimonials = [
  {
    clientName: "Budi Santoso",
    company: "PT Maju Bersama Indonesia",
    quote:
      "DAC Corporation membantu kami merancang ulang struktur organisasi dan sistem HR yang jauh lebih efisien. Hasilnya luar biasa — produktivitas meningkat 40% dalam 6 bulan!",
  },
  {
    clientName: "Siti Rahayu",
    company: "Koperasi Usaha Digital Nusantara",
    quote:
      "Coach DAC memberikan perspektif yang sangat segar dalam strategi bisnis kami. Beliau tidak hanya memberi teori, tapi langsung terlibat dalam implementasi.",
  },
  {
    clientName: "Ahmad Fauzi",
    company: "CV Teknologi Mandiri",
    quote:
      "Tim IT DAC Corporation membangun sistem manajemen yang sesuai kebutuhan kami dengan tepat waktu dan anggaran. Sangat profesional dan komunikatif.",
  },
];

export function TestimonialsSection() {
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;
  const { data: testimonials } = useGetTestimonials();
  const display =
    testimonials && testimonials.length > 0
      ? testimonials
      : fallbackTestimonials;

  return (
    <section id="insights" className="relative py-24">
      <div className="navy-gradient absolute inset-0" />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {display.map((testimonial, index) => (
            <motion.div
              key={testimonial.clientName}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all"
              data-ocid={`testimonials.item.${index + 1}`}
            >
              <Quote size={32} className="text-gold mb-4 opacity-70" />
              <p className="text-white/90 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-white/20 pt-4">
                <div className="font-semibold text-white">
                  {testimonial.clientName}
                </div>
                <div className="text-gold/80 text-sm mt-1">
                  {testimonial.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client logos row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            "PT. Maju Bersama",
            "Digital Nusantara",
            "CV. Teknologi",
            "Koperasi Mandiri",
            "Yayasan Inovasi",
          ].map((name) => (
            <div
              key={name}
              className="bg-white/10 border border-white/20 rounded-xl px-6 py-3 text-white/70 text-sm font-medium"
            >
              {name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
