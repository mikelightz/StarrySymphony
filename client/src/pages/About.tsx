import { motion } from "framer-motion";
import { Sprout, Brain, Moon, HandHelping } from "lucide-react";
import { HeadingReveal } from "@/components/EditorialReveal";
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  imageBreathReveal,
} from "@/lib/animations";

export default function About() {
  return (
    <div className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-custom max-w-4xl">
        <HeadingReveal
          as="h1"
          animateOnMount
          wrapperClassName="mb-16 md:mb-20 text-center"
          className="font-playfair tracking-widest uppercase font-light text-4xl md:text-5xl text-foreground"
        >
          About
        </HeadingReveal>

        <motion.div
          className="flex flex-col md:flex-row items-center gap-12 md:gap-14"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
        >
          {/* Circular portrait image */}
          <motion.div
            className="group w-64 h-64 rounded-full overflow-hidden shadow-[0_12px_40px_rgba(35,20,12,0.12)] border-4 border-border/50 flex-shrink-0 mx-auto"
            initial="hidden"
            animate="visible"
            variants={imageBreathReveal}
          >
            <img
              src="/images/new_3.jpg"
              alt="Founder portrait"
              className="w-full h-full object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </motion.div>

          <div>
            <h2 className="font-playfair tracking-widest uppercase font-light text-2xl mb-4 text-copper text-center md:text-left">
              Meet the Founder — Sierra Flor
            </h2>
            <p className="text-espresso mb-4 leading-relaxed">
              As a Somatic Astrologer & Wellness Counselor, I blend the ancient wisdom of astrology with modern embodiment practices and nervous system regulation techniques to guide you on your journey to harmonious living and authentic expression.
            </p>
            <p className="text-espresso mb-4 leading-relaxed">
              My approach is deeply rooted in the understanding that our bodies hold answers, our emotions carry messages, and the cosmos provides a natural rhythm mirrored on earth that we can align with for greater harmony and wellbeing.
            </p>
            <p className="text-espresso leading-relaxed">
              With over a decade of study in astrological wisdom, somatic practices, and psychological healing modalities, I create safe, nurturing spaces for exploration, growth, and impact that honors your unique path.
            </p>
          </div>
        </motion.div>

        {/* Philosophy Section */}
        <div className="mt-24 md:mt-32">
          <HeadingReveal
            as="h2"
            wrapperClassName="mb-12 text-center"
            className="font-playfair tracking-widest uppercase font-light text-3xl text-foreground"
          >
            Our Philosophy
          </HeadingReveal>

          {/* A serene nature scene with earthy tones */}
          <motion.div
            className="group mb-12 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(35,20,12,0.12)]"
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            variants={imageBreathReveal}
          >
            <img
              src="/images/IMG_0535.jpg"
              alt="Serene nature landscape"
              className="w-full h-64 md:h-80 object-cover object-[center_35%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <PhilosophyCard
              index={0}
              icon={<Sprout className="h-8 w-8" />}
              title="Earth • Sky Connection"
              description="We believe in honoring both our earthly existence and cosmic connections. By aligning with natural rhythms, we find balance and purpose in our daily lives."
              color="olive"
            />

            <PhilosophyCard
              index={1}
              icon={<Brain className="h-8 w-8" />}
              title="Mind • Body Integration"
              description="Our approach integrates psychological understanding with somatic awareness, honoring the profound connection between emotional patterns and physical experience."
              color="terracotta"
            />

            <PhilosophyCard
              index={2}
              icon={<Moon className="h-8 w-8" />}
              title="Planetary Wisdom"
              description="We use the movements of the planets as a powerful framework for personal growth, self-reflection, and renewal, honoring ancient traditions in a modern context."
              color="gold"
            />

            <PhilosophyCard
              index={3}
              icon={<HandHelping className="h-8 w-8" />}
              title="Embodied Practice"
              description="We believe true transformation happens when we honor the body's wisdom through intentional awareness, movement, and inspired action."
              color="deepblue"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface PhilosophyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: "olive" | "terracotta" | "gold" | "deepblue";
  index?: number;
}

function PhilosophyCard({
  icon,
  title,
  description,
  color,
  index = 0,
}: PhilosophyCardProps) {
  const colorClass = {
    olive: "text-forest",
    terracotta: "text-copper",
    gold: "text-gold",
    deepblue: "text-foreground",
  }[color];

  return (
    <motion.div
      className="bg-muted/35 backdrop-blur-sm p-8 rounded-2xl border border-white/25 shadow-[0_8px_28px_rgba(60,42,30,0.07)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(60,42,30,0.1)]"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, ease: EDITORIAL_EASE, delay: index * 0.12 }}
      viewport={EDITORIAL_VIEWPORT}
    >
      <div className={`text-3xl mb-4 ${colorClass}`}>{icon}</div>
      <h3 className="font-playfair tracking-widest uppercase font-light text-xl mb-3 text-foreground">{title}</h3>
      <p className="text-espresso leading-relaxed">{description}</p>
    </motion.div>
  );
}
