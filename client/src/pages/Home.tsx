import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLocation } from "wouter";
import { Star, Moon, Heart, ArrowLeft, ArrowRight } from "lucide-react";
import MoonPhases from "@/components/MoonPhases";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { fadeIn, slideUp } from "@/lib/animations";
import { HeadingReveal } from "@/components/EditorialReveal";
import { EDITORIAL_EASE, EDITORIAL_VIEWPORT } from "@/lib/animations";
import { useSanityQuery } from "@/hooks/useSanity";
import imageUrlBuilder from '@sanity/image-url'
import { client } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'

interface SanityTestimonial {
  _id: string
  author: string
  role?: string
  quote: string
  rating?: number
  featured?: boolean
}

const DEFAULT_TESTIMONIALS: Array<Pick<SanityTestimonial, 'author' | 'quote'> & { _id?: string }> = [
  {
    _id: 'default-michael',
    quote:
      'The embodiment practices have completely transformed how I handle stress. I finally feel connected to my body again after years of living entirely in my head.',
    author: 'Michael',
  },
  {
    _id: 'default-sarah',
    quote:
      'Understanding my natural rhythms through the lunar cycles has brought so much peace and productivity to my life. Sierra\'s guidance is truly invaluable.',
    author: 'Sarah',
  },
]
export default function Home() {
  const [_, navigate] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: missionScrollProgress } = useScroll({
    target: missionRef,
    offset: ["start end", "end start"],
  });
  const smoothMissionProgress = useSpring(missionScrollProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const portraitY = useTransform(smoothMissionProgress, [0, 1], [18, -18]);
  const accentBlockY = useTransform(smoothMissionProgress, [0, 1], [-14, 14]);
  const { data: homeContent } = useSanityQuery<any>(`*[_id == "homePage"][0]`);
  const { data: featuredTestimonials } = useSanityQuery<SanityTestimonial[]>(
    `*[_type == "testimonial" && featured == true] | order(_createdAt asc)`
  );

  const heroHeading = homeContent?.heroHeading || "OMFLOR WELLNESS";
  const heroSubheading = homeContent?.heroSubheading || "Your Roadmap Home to Wholeness in Psyche, Soma, and Stars";
  const heroCtaText = homeContent?.heroCtaText || "Discover Astrosomatics";
  const heroCtaLink = homeContent?.heroCtaLink || "https://payhip.com/b/isUBL";
  const heroVideoUrl = homeContent?.heroVideoUrl || "/videos/v2/Cosmic_Wellness_Journey_2.mp4";

  const builder = imageUrlBuilder(client)

  function urlForMissionImage(source: unknown) {
    if (!source) return null
    return builder.image(source).width(900).auto('format').url()
  }
  const missionHeading = homeContent?.missionHeading || 'OUR MISSION'
  const missionImageUrl =
    urlForMissionImage(homeContent?.missionImage) || '/images/v2/IMG_0470.JPG'
  const missionCtaText = homeContent?.missionCtaText || 'Read More'
  const missionBlocks = Array.isArray(homeContent?.missionText)
    ? homeContent.missionText
    : null

  const pathwayItems: PathwayItem[] =
    homeContent?.pathwayItems && homeContent.pathwayItems.length > 0
      ? (homeContent.pathwayItems as SanityPathwayItem[]).map((item) => {
        const preset =
          PATHWAY_PRESETS[item.themePreset ?? 'marfim'] ?? PATHWAY_PRESETS.marfim
        return {
          _key: item._key,
          title: item.title,
          subtitle: item.subtitle,
          href: item.href,
          ...preset,
          customBgColor: item.customBgColor?.trim() || undefined,
          customTitleColor: item.customTitleColor?.trim() || undefined,
          customSubtitleColor: item.customSubtitleColor?.trim() || undefined,
        }
      })
      : DEFAULT_PATHWAY_ITEMS

  const testimonialsHeading =
    homeContent?.testimonialsHeading || "Sacred Integrations";
  const testimonialsSubheading =
    homeContent?.testimonialsSubheading ||
    "Hear from those who have journeyed with us.";

  const displayTestimonials =
    featuredTestimonials && featuredTestimonials.length > 0
      ? featuredTestimonials
      : DEFAULT_TESTIMONIALS

  useEffect(() => {
    // Force play on mount to bypass mobile browser restrictions on standard autoPlay attributes
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Mobile browser blocked autoplay:", err);
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-cloth">
      <div
        className="relative bg-cover bg-center bg-no-repeat w-full overflow-hidden"
        style={{ backgroundImage: "url('/images/textures/texture-3.png')" }}
      >
        {/* Soft left-side scrim on desktop to keep text & button crisp over bright texture */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-espresso/55 via-espresso/25 to-transparent z-[5]"
        />
        <div className="absolute inset-0 bg-noise bg-repeat pointer-events-none opacity-0 mix-blend-overlay" />

        {/* Hero Section */}
        <div className="pt-24 pb-16 md:pt-40 md:pb-32 px-4 relative z-10">
          <div className="container-custom max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="flex-1 text-center lg:text-left z-20"
            >
              <h1 className="font-playfair text-5xl md:text-7xl lg:text-[6rem] text-cloth mb-6 md:mb-8 capitalize tracking-normal leading-[1.1] whitespace-pre-line drop-shadow-[0_2px_14px_rgba(24,14,8,0.28)]">
                {heroHeading}
              </h1>

              <motion.p
                className="text-cloth/95 font-lato text-base md:text-xl font-normal mb-8 md:mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed drop-shadow-[0_2px_10px_rgba(24,14,8,0.45)]"
                initial="hidden"
                animate="visible"
                variants={slideUp}
              >
                {heroSubheading}
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={slideUp}
                custom={0.3}
              >
                <button
                  className="group inline-flex items-center gap-2.5 bg-espresso/85 backdrop-blur-md text-cloth border border-cloth/35 hover:bg-terracota hover:text-white hover:border-transparent px-8 py-4 rounded-full transition-[transform,background-color,box-shadow,color,border-color] duration-500 ease-out hover:-translate-y-0.5 font-lato tracking-widest text-sm uppercase shadow-[0_10px_28px_rgba(24,14,8,0.25)] hover:shadow-xl cursor-pointer"
                  onClick={() => {
                    window.open(
                      heroCtaLink,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                >
                  <span>{heroCtaText}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              className="flex-1 relative w-full flex justify-center lg:justify-end mt-8 md:mt-12 lg:mt-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Arched image container */}
              <div className="relative z-10 w-[65%] sm:w-[50%] md:w-[60%] lg:w-[80%] aspect-[3/4] rounded-t-full overflow-hidden shadow-2xl bg-black/5 mx-auto lg:mr-0 lg:ml-auto">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  {/* Moved the source here and added the type attribute */}
                  <source
                    src="/videos/v2/Cosmic_Wellness_Journey_2.mp4"
                    type="video/mp4"
                  />
                  {/* Fallback text just in case the browser utterly fails */}
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Background offset shape/texture placeholder */}
              <div
                className="absolute top-[8%] left-[10%] lg:-left-[10%] w-[55%] sm:w-[45%] md:w-[55%] lg:w-[70%] h-[90%] backdrop-blur-md rounded-tl-3xl -z-10 shadow-2xl"
                style={{ backgroundColor: "hsl(var(--terracota) / 0.35)" }}
              ></div>

              {/* Planet Badge replacing the "NEW" circle */}
              <div className="absolute top-4 left-[70%] sm:top-1/4 sm:left-[80%] md:top-[10%] md:left-[70%] lg:-top-12 lg:-right-16 lg:left-auto z-20">
                <PlanetBadge />
              </div>
            </motion.div>
          </div>
        </div>
        {/* Texture Divider */}
        <div className="w-full h-24 md:h-40 relative z-20">
          <img
            src="/images/textures/texture-4.png"
            alt="Texture Divider"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mission Section */}
        <div ref={missionRef} className="py-24 md:py-36 px-4 relative z-10">
          <div className="container-custom max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-0 max-w-5xl mx-auto relative px-4 md:px-0">
              <motion.div
                style={{ y: portraitY }}
                className="relative order-2 sm:order-1 w-[85%] sm:w-[45%] md:w-5/12 flex justify-center sm:justify-end z-10 -mt-3 sm:mt-0 will-change-transform"
              >
                <motion.div
                  className="group relative w-[85%] aspect-[4/5] sm:aspect-[3/4]"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={EDITORIAL_VIEWPORT}
                  transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                >
                  <div className="w-full h-full overflow-hidden rounded-sm shadow-[0_12px_40px_rgba(35,20,12,0.14)]">
                    <img
                      src={missionImageUrl}
                      alt={missionHeading}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  {/* Decorative background block shifted slightly left and down with spring counter-parallax */}
                  <motion.div
                    style={{ y: accentBlockY }}
                    className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 w-3/4 h-3/4 bg-terracota/25 -z-10 rounded-sm will-change-transform"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                className="order-1 sm:order-2 w-full sm:w-[65%] md:w-8/12 bg-dune/95 p-8 sm:p-6 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl border border-white/15 shadow-[0_12px_40px_rgba(35,20,12,0.12)] z-20 sm:-ml-12 md:-ml-16"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={EDITORIAL_VIEWPORT}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              >
                <div className="space-y-4 md:space-y-6 lg:space-y-8">
                  <HeadingReveal
                    as="h2"
                    className="font-playfair text-3xl sm:text-3xl md:text-5xl lg:text-6xl text-gold font-normal capitalize drop-shadow-sm leading-none"
                  >
                    {missionHeading}
                  </HeadingReveal>

                  {/* Clean standard text block, rescaled to normal mobile sizes */}
                  <div className="space-y-4 md:space-y-6 font-lato text-cloth text-sm md:text-lg leading-relaxed md:leading-relaxed font-light drop-shadow-md">
                    {missionBlocks && missionBlocks.length > 0 ? (
                      <PortableText value={missionBlocks} />
                    ) : (
                      <>
                        <p>
                          At OmFlor Wellness, we believe that true transformation
                          happens when we align with both our inner wisdom and the
                          natural rhythms that surround us. Our approach combines
                          somatic embodiment practices, astrological & ancestral
                          wisdom, and psycho-spiritual guidance to help you
                          reconnect and reimagine yourself in a holistic way.
                        </p>
                        <p>
                          Through intentional practices and gentle awareness, we
                          create a nurturing space for you to honor your body's
                          wisdom and harness the power of celestial cycles for
                          profound personal and creative expression.
                        </p>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => navigate('/about')}
                    className="group inline-flex items-center gap-2.5 bg-cloth text-dune hover:bg-white hover:text-black px-9 py-3.5 rounded-full transition-[transform,background-color,color] duration-500 ease-out font-lato tracking-widest text-xs uppercase mt-6 shadow-[0_6px_20px_rgba(35,20,12,0.08)]"
                  >
                    <span>{missionCtaText}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-20 md:mt-28 border-t border-border/40 pt-14 md:pt-20">
              <FeatureCard
                index={0}
                icon={
                  <Moon
                    className="h-8 w-8 md:h-10 md:w-10 text-dune"
                    strokeWidth={1}
                  />
                }
                title="Celestial Wisdom"
                description="Harness the energy of planetary movements to align your self-nourishment practices with natural cycles."
              />

              <FeatureCard
                index={1}
                icon={
                  <Heart
                    className="h-8 w-8 md:h-10 md:w-10 text-dune"
                    strokeWidth={1}
                  />
                }
                title="Embodiment"
                description="Learn to listen to your body's innate wisdom through somatic awareness practices."
              />

              <FeatureCard
                index={2}
                icon={
                  <Star
                    className="h-8 w-8 md:h-10 md:w-10 text-oliva"
                    strokeWidth={1}
                  />
                }
                title="Emotional Alchemy"
                description="Develop emotional intelligence and resilience through psychosomatic techniques."
              />
            </div>

            {/*<div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 mt-20 pt-16">
              <ServiceCard
                image="https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                title="Coaching"
                description="Harness the energy of moon phases to align your self-care practices with natural cycles."
              />

              <ServiceCard
                image="https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                title="Program"
                description="Learn to listen to your body's innate wisdom through somatic awareness practices."
              />

              <ServiceCard
                image="https://images.unsplash.com/photo-1600508774634-4e11d34730e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                title="Shop"
                description="Develop emotional intelligence and resilience through psychosomatic techniques."
              />
            </div>*/}
          </div>
        </div>

        {/* Pathway Section */}
        <section
          aria-label="Explore your path"
          className="pt-4 pb-20 md:pt-8 md:pb-32 px-4 relative z-10"
        >
          {/* Lightweight GPU-composited radial glow orb behind Pathway */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
          >
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[26rem] rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, hsl(var(--areia-rose) / 0.14) 0%, transparent 70%)",
              }}
              animate={{
                x: [-16, 18, -16],
                y: [-10, 14, -10],
                scale: [1, 1.05, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="container-custom max-w-5xl mx-auto">
            <motion.div
              className="bg-espresso/30 backdrop-blur-md border border-cloth/20 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={EDITORIAL_VIEWPORT}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            >
              <p className="text-center font-lato text-cloth text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mx-auto">
                Explore the wisdom of your inner world. Reconnect with your
                body. Receive the guidance that calls you deeper. Bring the
                life within you into form.
              </p>

              <div className="border-t border-cloth/15 my-6 md:my-8" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {pathwayItems.map((item, idx) => (
                  <PathwayCard
                    key={item._key ?? `${item.title}-${idx}`}
                    item={item}
                    index={idx}
                    onNavigate={navigate}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Testimonials Section */}
      <div className="py-24 md:py-36 px-4 relative z-10 bg-dune/90 overflow-hidden">
        <div className="container-custom max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <HeadingReveal
              as="h2"
              wrapperClassName="mb-4"
              className="font-playfair text-4xl md:text-5xl lg:text-6xl text-gold font-normal capitalize"
            >
              {testimonialsHeading}
            </HeadingReveal>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={EDITORIAL_VIEWPORT}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE, delay: 0.12 }}
              className="text-cloth/85 font-lato text-sm tracking-widest uppercase"
            >
              {testimonialsSubheading}
            </motion.p>
          </div>

          <TestimonialsCarousel testimonials={displayTestimonials} />
        </div>
      </div>
    </div>
  );
}

type PathwayPresetKey = 'marfim' | 'cloth' | 'areia-rose' | 'clay'

interface SanityPathwayItem {
  _key?: string
  title: string
  subtitle: string
  href: string
  themePreset?: PathwayPresetKey
  customBgColor?: string
  customTitleColor?: string
  customSubtitleColor?: string
}

interface PathwayItem {
  _key?: string
  title: string
  subtitle: string
  href: string
  tintClass: string
  titleClass: string
  subtitleClass: string
  customBgColor?: string
  customTitleColor?: string
  customSubtitleColor?: string
}

const PATHWAY_PRESETS: Record<
  PathwayPresetKey,
  Pick<PathwayItem, 'tintClass' | 'titleClass' | 'subtitleClass'>
> = {
  marfim: {
    tintClass: 'bg-marfim',
    titleClass: 'text-espresso',
    subtitleClass: 'text-casa',
  },
  cloth: {
    tintClass: 'bg-cloth/70',
    titleClass: 'text-casa',
    subtitleClass: 'text-espresso/90',
  },
  'areia-rose': {
    tintClass: 'bg-areia-rose/45',
    titleClass: 'text-ambar-rustico',
    subtitleClass: 'text-casa',
  },
  clay: {
    tintClass: 'bg-clay/25',
    titleClass: 'text-dune',
    subtitleClass: 'text-espresso/90',
  },
}

const DEFAULT_PATHWAY_ITEMS: PathwayItem[] = [
  {
    title: 'UNDERSTAND',
    subtitle: 'Know your inner blueprint.',
    href: '/offerings#astrology-reading',
    ...PATHWAY_PRESETS.marfim,
  },
  {
    title: 'EMBODY',
    subtitle: 'Return to your body.',
    href: '/offerings#astrosomatic-session',
    ...PATHWAY_PRESETS.cloth,
  },
  {
    title: 'RECEIVE',
    subtitle: 'Listen to inner wisdom.',
    href: '/offerings#oracle-reading',
    ...PATHWAY_PRESETS['areia-rose'],
  },
  {
    title: 'CREATE',
    subtitle: 'Bring your vision to life.',
    href: '/offerings#the-homecoming-journey',
    ...PATHWAY_PRESETS.clay,
  },
]
interface PathwayCardProps {
  item: PathwayItem;
  index: number;
  onNavigate: (to: string) => void;
}

function PathwayCard({ item, index, onNavigate }: PathwayCardProps) {
  const isExternal = /^https?:\/\//i.test(item.href)

  return (
    <motion.a
      href={item.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={(e) => {
        if (isExternal) return
        e.preventDefault()
        onNavigate(item.href)
      }}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-nude px-6 py-5 md:py-6 flex flex-col items-center justify-center text-center shadow-md border border-white/40 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cloth cursor-pointer"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 ease-out group-hover:opacity-90 ${item.customBgColor ? '' : item.tintClass
          }`}
        style={
          item.customBgColor ? { backgroundColor: item.customBgColor } : undefined
        }
      />
      <span
        className={`relative z-10 font-playfair uppercase tracking-[0.14em] text-lg md:text-xl font-bold mb-1 ${item.customTitleColor ? '' : item.titleClass
          }`}
        style={
          item.customTitleColor ? { color: item.customTitleColor } : undefined
        }
      >
        {item.title}
      </span>
      <span
        className={`relative z-10 font-lato text-sm md:text-base font-normal ${item.customSubtitleColor ? '' : item.subtitleClass
          }`}
        style={
          item.customSubtitleColor
            ? { color: item.customSubtitleColor }
            : undefined
        }
      >
        {item.subtitle}
        <span
          aria-hidden="true"
          className="block h-[1px] w-full bg-current/40 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out mt-0.5"
        />
      </span>
    </motion.a>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
}

function FeatureCard({ icon, title, description, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      className="bg-muted/40 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-border/30 p-6 md:p-10 flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-xl transition-[transform,box-shadow] duration-500 ease-out"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EDITORIAL_EASE, delay: index * 0.1 }}
      viewport={EDITORIAL_VIEWPORT}
    >
      <div className="mb-4 md:mb-6 p-3 md:p-4 bg-background rounded-full">
        {icon}
      </div>
      <h3 className="font-playfair text-xl md:text-2xl mb-3 md:mb-4 text-cloth tracking-wider uppercase">
        {title}
      </h3>
      <p className="text-espresso font-lato font-light text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
}

function ServiceCard({ image, title, description }: ServiceCardProps) {
  return (
    <motion.div
      className="flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
      viewport={EDITORIAL_VIEWPORT}
    >
      <div className="w-[85%] md:w-full aspect-[3/4] mb-6 overflow-hidden rounded-t-full rounded-b-md shadow-[0_12px_40px_rgba(35,20,12,0.12)] border-2 border-transparent group-hover:border-clay/30 transition-all duration-500 ease-out">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
        />
      </div>
      <h3 className="font-playfair text-2xl mb-3 text-cloth capitalize">
        {title}
      </h3>
      <p className="text-cloth/90 font-lato font-light text-sm leading-relaxed mb-4 max-w-[250px]">
        {description}
      </p>
      <button className="bg-clay text-background hover:bg-dune px-8 py-3 rounded-full text-xs tracking-widest uppercase font-lato transition-all duration-500 ease-out">
        More
      </button>
    </motion.div>
  );
}

type DisplayTestimonial = Pick<
  SanityTestimonial,
  "author" | "quote" | "role" | "rating"
> & { _id?: string };

function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: DisplayTestimonial[];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const totalUnique = testimonials.length;
  // Ensure >= 6 slides in the track when looping so Embla wraps off-screen without dropping peeking side cards.
  const repeatCount =
    totalUnique > 1 && totalUnique < 6 ? Math.ceil(6 / totalUnique) : 1;

  const slides = useMemo(
    () =>
      Array.from({ length: repeatCount }, (_, cycle) =>
        testimonials.map((item, idx) => ({
          item,
          originalIdx: idx,
          slideKey: `${item._id ?? item.author}-${cycle}-${idx}`,
        }))
      ).flat(),
    [testimonials, repeatCount]
  );

  useEffect(() => {
    if (!api) return;

    const updateState = () => {
      setSelectedIndex(api.selectedScrollSnap());
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };

    updateState();
    api.on("select", updateState);
    api.on("reInit", updateState);

    return () => {
      api.off("select", updateState);
      api.off("reInit", updateState);
    };
  }, [api]);

  const useLoop = totalUnique > 1;
  const activeOriginalIdx = totalUnique > 0 ? selectedIndex % totalUnique : 0;

  const scrollToOriginalIndex = (targetOriginalIdx: number) => {
    if (!api || slides.length === 0) return;

    const totalSlides = slides.length;
    let bestIdx = targetOriginalIdx;
    let bestDist = Infinity;

    for (let i = 0; i < totalSlides; i++) {
      if (i % totalUnique !== targetOriginalIdx) continue;
      const directDist = Math.abs(i - selectedIndex);
      const wrapDist = totalSlides - directDist;
      const dist = Math.min(directDist, wrapDist);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    api.scrollTo(bestIdx);
  };

  return (
    <div className="relative">
      <div
        style={
          totalUnique > 1
            ? {
              maskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            }
            : undefined
        }
      >
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: useLoop,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-6 items-stretch py-4">
            {slides.map(({ item, slideKey }, idx) => {
              const isActive = idx === selectedIndex;

              return (
                <CarouselItem
                  key={slideKey}
                  // Do not animate transform on CarouselItem: Embla wraps loop slides by snapping translate3d off-screen.
                  className={`pl-4 md:pl-6 relative ${isActive ? "z-20" : "z-0"
                    } ${totalUnique === 1
                      ? "basis-full max-w-3xl mx-auto"
                      : "basis-[88%] sm:basis-[76%] md:basis-[64%] lg:basis-[56%]"
                    }`}
                >
                  <div
                    className={`h-full transition-[opacity,transform] duration-500 ease-out ${isActive
                      ? "opacity-100 scale-100"
                      : "opacity-55 scale-[0.94] hover:opacity-80"
                      }`}
                  >
                    <TestimonialCard
                      quote={item.quote}
                      author={item.author}
                      role={item.role}
                      rating={item.rating}
                      isActive={isActive}
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      {totalUnique > 1 && (
        <div className="mt-8 md:mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous testimonial"
            className="h-10 w-10 rounded-full flex items-center justify-center bg-cloth/20 text-cloth border border-cloth/25 transition-colors duration-300 hover:bg-cloth hover:text-espresso disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cloth"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Testimonial slides"
          >
            {testimonials.map((item, idx) => {
              const active = idx === activeOriginalIdx;
              return (
                <button
                  key={item._id ?? `${item.author}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => scrollToOriginalIndex(idx)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cloth ${active
                    ? "w-7 bg-cloth"
                    : "w-2 bg-cloth/35 hover:bg-cloth/65"
                    }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label="Next testimonial"
            className="h-10 w-10 rounded-full flex items-center justify-center bg-cloth/20 text-cloth border border-cloth/25 transition-colors duration-300 hover:bg-cloth hover:text-espresso disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cloth"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  rating?: number;
  isActive?: boolean;
}

function TestimonialCard({
  quote,
  author,
  role,
  rating = 5,
  isActive = true,
}: TestimonialCardProps) {
  const starCount = Math.max(1, Math.min(5, Math.round(rating || 5)));

  return (
    <div
      className={`h-full p-8 md:p-12 rounded-3xl md:rounded-[2.5rem] border relative flex flex-col justify-between transition-[opacity,background-color,border-color] duration-500 ease-out ${isActive
        ? "bg-card/95 shadow-[0_8px_28px_rgba(60,42,30,0.07)] border-white/25"
        : "bg-card/75 shadow-none border-white/15"
        }`}
    >
      <div className="absolute top-4 left-4 md:top-8 md:left-8 text-gold/20 text-4xl md:text-6xl font-prata tracking-widest uppercase font-light leading-none pointer-events-none">
        &ldquo;
      </div>
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center mb-6 md:mb-8 gap-1">
            {Array.from({ length: starCount }).map((_, index) => (
              <Star
                key={index}
                className="h-4 w-4 md:h-5 md:w-5 text-gold"
                fill="currentColor"
              />
            ))}
          </div>
          <p className="font-lato font-light text-espresso leading-relaxed md:leading-loose text-base md:text-lg mb-6 md:mb-8 italic">
            {quote}
          </p>
        </div>
        <div>
          <p className="font-playfair text-espresso uppercase tracking-widest text-xs md:text-sm">
            — {author}
          </p>
          {role && (
            <p className="font-lato text-casa/80 text-xs tracking-wide mt-1">
              {role}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function PlanetBadge() {
  return (
    <div className="w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-48 lg:h-48 flex items-center justify-center pointer-events-none">
      <motion.div
        className="relative w-full h-full text-cloth flex items-center justify-center drop-shadow-lg"
        animate={{ rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-90">
          <defs>
            <mask id="planet-mask">
              <rect width="100" height="100" fill="white" />
              {/* Crescent shadow simulating eclipse / planet intersection */}
              <circle cx="42" cy="50" r="24" fill="black" />
            </mask>
          </defs>

          {/* Radial Sunburst */}
          <g mask="url(#planet-mask)">
            {Array.from({ length: 90 }).map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2="50"
                y2="4"
                stroke="currentColor"
                strokeWidth="0.6"
                transform={`rotate(${(i * 360) / 90} 50 50)`}
              />
            ))}
          </g>

          {/* Sun/Planet Core */}
          <circle cx="50" cy="50" r="7" fill="currentColor" opacity="0.95" />
          {/* Subtle outer ring */}
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.2"
            opacity="0.4"
          />
        </svg>
      </motion.div>

      {/* Subtle Star Accents */}
      <Star className="absolute top-6 right-8 md:right-12 w-3 h-3 md:w-4 md:h-4 text-cloth/80 fill-cloth/80 animate-pulse" />
      <Star className="absolute bottom-6 md:bottom-8 left-6 md:left-8 w-2 h-2 md:w-3 md:h-3 text-cloth/60 fill-cloth/60 animate-pulse delay-500" />
      <Star className="absolute top-1/2 -right-4 w-2 h-2 text-cloth/70 fill-cloth/70 animate-pulse delay-1000" />
      <Star className="absolute bottom-2 md:bottom-4 right-8 w-2 h-2 text-cloth/50 fill-cloth/50 animate-pulse delay-700" />
      <Star className="absolute top-8 left-6 w-1 h-1 md:w-1.5 md:h-1.5 text-cloth/60 fill-cloth/60" />
    </div>
  );
}
